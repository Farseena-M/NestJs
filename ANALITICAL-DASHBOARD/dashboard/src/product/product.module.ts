import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { Product, ProductSchema } from './model/product.schema';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Review, ReviewSchema } from './model/review.schema';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema },{ name: Review.name, schema: ReviewSchema }])],
  controllers: [ProductController],
  providers: [ProductService],
})
export class ProductModule { }
