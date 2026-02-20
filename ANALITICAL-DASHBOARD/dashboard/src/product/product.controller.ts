import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/createProductDto';
import { multerOptions } from './middlewares/multer.config';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { UpdateProductDto } from './dto/updateProductDto';
import { CreateReviewDto } from './dto/reviewDto';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) { }

  @Post()
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'image' },
        { name: 'document' },
      ],
      multerOptions
    )
  )
  async createProduct(
    @Body() body: CreateProductDto,
    @UploadedFiles() files: {
      image?: Express.Multer.File[];
      document?: Express.Multer.File[];
    }
  ) {
    try {
      const imageFile = files.image?.[0];
      const documentFile = files.document?.[0];

      const productData = {
        ...body,
        image: imageFile?.filename,
        document: documentFile?.filename,
      };

      const product = await this.productService.create(productData);
      return {
        message: 'product created successfully',
        data: product,
      };
    } catch (error) {
      return {
        message: 'product creation failed',
        error: error.message,
      };
    }
  }



  @Put(':id')
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'image' },
        { name: 'document' },
      ],
      multerOptions
    )
  )
  async updateProduct(
    @Param('id') id: string,
    @Body() body: UpdateProductDto,
    @UploadedFiles() files: {
      image?: Express.Multer.File[];
      document?: Express.Multer.File[];
    }
  ) {
    try {
      const imageFile = files.image?.[0];
      const documentFile = files.document?.[0];

      const updateData = {
        ...body,
        ...(imageFile && { image: imageFile.filename }),
        ...(documentFile && { document: documentFile.filename }),
      };

      const updatedProduct = await this.productService.update(id, updateData);

      return {
        message: 'product updated successfully',
        data: updatedProduct,
      };
    } catch (error) {
      return {
        message: 'product update failed',
        error: error.message,
      };
    }
  }



  @Get()
  async getAllProducts() {
    const products = await this.productService.findAll();
    return {
      message: 'All products fetched successfully',
      data: products
    };
  }


  @Delete(':id')
  async deleteProduct(@Param('id') id: string) {
    return this.productService.deleteProduct(id);
  }

  @Post('review')
  async createdReview(@Body() dto: CreateReviewDto) {
    return this.productService.createReview(dto);
  }

  @Get('price-range')
  getProductsInPriceRange() {
    return this.productService.findProductsInPriceRange(500, 1000);
  }


  @Get('category/:categoryId')
  getProductsByCategory(@Param('categoryId') categoryId: string) {
    return this.productService.findByCategory(categoryId);
  }


  @Get('rating')
  getProductsByHighRating() {
    return this.productService.findByRatingAbove(4.5);
  }

  @Get('latest')
  getLatestProducts() {
    return this.productService.findAllSortedByDate();
  }


  @Get('with-category')
  getAllWithCategoryName() {
    return this.productService.findAllWithCategoryName();
  }



  @Get('user-review')
  ProductWithReview() {
    return this.productService.reviewWithUerAndProduct();
  }


  @Get('avg-price-per-category')
  avgPricePerCategories() {
    return this.productService.avgPricePerCategory();
  }



  @Get('count-products-per-category')
  countProductsPerCategories() {
    return this.productService.countProductsPerCategory();
  }


  @Get('highest-rated-product-per-category')
  highestRatedProductPerCategory() {
    return this.productService.highestRatedProductPerCategory();
  }
}
