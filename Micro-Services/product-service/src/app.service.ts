import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product, ProductDocument } from './model/product.schema';
import { Model } from 'mongoose';
import { CreateProductDto } from './dto/product.dto';
import { UpdateProductDto } from './dto/update.productDto';

@Injectable()
export class AppService {

  constructor(@InjectModel(Product.name) private productModel: Model<ProductDocument>) { }

  // getProducts() {
  //   return [
  //     { id: 1, name: 'Laptop' },
  //     { id: 2, name: 'Tv' },
  //   ];
  // }

  async createProducts(createProductDto: CreateProductDto) {
    return this.productModel.create(createProductDto)
  }

  async getProducts() {
    return this.productModel.find().exec();
  }

  async updateProduct(id: string, update: UpdateProductDto) {
    return this.productModel.findByIdAndUpdate(id, update, { new: true }).exec();
  }

  async deleteProduct(id: string) {
    return this.productModel.findByIdAndDelete(id).exec();
  }
}
