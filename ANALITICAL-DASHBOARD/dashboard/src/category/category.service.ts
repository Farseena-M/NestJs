import { BadRequestException, Injectable } from '@nestjs/common';
import { Category, CategoryDocument } from './model/category.schema';
import { CreateCategoryDto } from './dto/createCategoryDto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class CategoryService {

    constructor(
        @InjectModel(Category.name)
        private readonly categoryModel: Model<CategoryDocument>,
    ) { }

    async create(dto: CreateCategoryDto): Promise<Category> {
        const existing = await this.categoryModel.findOne({ name: dto.name });
        if (existing) {
            throw new BadRequestException('Category already exists');
        }
        const category = new this.categoryModel(dto);
        return category.save();
    }
}
