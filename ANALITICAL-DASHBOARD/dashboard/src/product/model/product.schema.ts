import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Category } from 'src/category/model/category.schema';

@Schema()
export class Product extends Document {
    @Prop({ required: true })
    name: string;

    @Prop({ type: Types.ObjectId, ref: 'Category' })
    category: Category | Types.ObjectId;

    @Prop({ required: true, type: Number })
    price: number;


    @Prop({ required: true, type: Number, default: 0 })
    stock: number;

    @Prop()
    description: string;

    @Prop()
    image: string;

    @Prop()
    document: string;

    @Prop({ type: Date, default: Date.now })
    createdAt: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
