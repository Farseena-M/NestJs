import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './model/product.schema';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/createProductDto';
import { UpdateProductDto } from './dto/updateProductDto';
import { Review } from './model/review.schema';
import { CreateReviewDto } from './dto/reviewDto';
import { Category } from 'src/category/model/category.schema';

@Injectable()
export class ProductService {
    constructor(@InjectModel(Product.name) private productModel: Model<Product>,
        @InjectModel(Review.name) private ReviewModel: Model<Review>
    ) { }

    async create(createProductDto: CreateProductDto): Promise<Product> {
        const product = await new this.productModel(createProductDto)
        return await product.save()
    }

    async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
        const product = await this.productModel.findOne({ _id: id });
        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        const updated = Object.assign(product, updateProductDto);
        return updated.save()
    }


    async findAll(categoryName?: string): Promise<Product[]> {
        return this.productModel.find().populate('category');
    }

    async deleteProduct(id: string): Promise<{ message: string }> {
        const result = await this.productModel.findByIdAndDelete(id);
        if (!result) {
            throw new NotFoundException('Product not found');
        }
        return { message: 'Product deleted successfully' };
    }

    async createReview(dto: CreateReviewDto): Promise<Review> {
        const review = new this.ReviewModel(dto);
        return review.save();
    }


    async findProductsInPriceRange(min: number, max: number) {
        return this.productModel.find({
            price: { $gte: min, $lte: max },
        }).exec();
    }


    async findByCategory(categoryId: string) {
        return this.productModel.find({ category: categoryId }).exec();
    }


    async findByRatingAbove(rating: number) {
        return this.ReviewModel.find({ rating: { $gt: rating } }).exec();
    }


    async findAllSortedByDate() {
        return this.productModel
            .find()
            .sort({ createdAt: -1 })
            .exec();
    }



    async findAllWithCategoryName() {
        return this.productModel
            .find()
            .populate('category', 'name')
            .exec();
    }


    async reviewWithUerAndProduct() {
        const review = await this.ReviewModel.find().populate({ path: 'userId', select: 'name' }).populate('productId');
        return review
    }



    async avgPricePerCategory() {
        return this.productModel.aggregate([
            {
                $addFields: {
                    categoryObjectId: { $toObjectId: '$category' }
                }
            },
            {
                $group: {
                    _id: '$categoryObjectId',
                    avgPrice: { $avg: '$price' }
                }
            },
            {
                $lookup: {
                    from: 'categories',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'category'
                }
            },
            {
                $unwind: '$category'
            },
            {
                $project: {
                    _id: 0,
                    category: '$category.name',
                    avgPrice: 1
                }
            }
        ]);
    }



    async countProductsPerCategory() {
        return this.productModel.aggregate([
            {
                $addFields: {
                    categoryObjectId: { $toObjectId: '$category' }
                }
            },
            {
                $group: {
                    _id: '$categoryObjectId',
                    count: { $sum: 1 },
                },
            },
            {
                $lookup: {
                    from: 'categories',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'category',
                },
            },
            { $unwind: '$category' },
            {
                $project: {
                    _id: 0,
                    category: '$category.name',
                    count: 1,
                },
            },
        ]);
    }


    async highestRatedProductPerCategory() {
        return this.productModel.aggregate([
            {
                $lookup: {
                    from: 'reviews',
                    let: { productIdStr: { $toString: '$_id' } },
                    pipeline: [
                        {
                            $match: {
                                $expr: { $eq: ['$productId', '$$productIdStr'] }
                            }
                        }
                    ],
                    as: 'reviews'
                }
            },
            {
                $addFields: {
                    topRating: { $max: '$reviews.rating' },
                },
            },
            { $sort: { topRating: -1 } },
            {
                $group: {
                    _id: { $toObjectId: '$category' },
                    topProduct: { $first: '$$ROOT' },
                },
            },
            {
                $lookup: {
                    from: 'categories',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'category',
                },
            },
            { $unwind: '$category' },
            {
                $project: {
                    _id: 0,
                    category: '$category.name',
                    topProduct: {
                        name: '$topProduct.name',
                        rating: '$topProduct.topRating'
                    },
                },
            },
        ]);
    }
}
