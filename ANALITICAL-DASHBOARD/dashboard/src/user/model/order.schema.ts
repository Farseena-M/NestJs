import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({})
export class Order extends Document {
    @Prop({ type: Types.ObjectId, ref: 'User', required: true })
    userId: Types.ObjectId;

    @Prop({ type: [Types.ObjectId], ref: 'Product', required: true })
    productIds: Types.ObjectId[];


    @Prop({ type: Number, required: true, min: 0 })
    totalAmount: number;

    @Prop({ type: Date, default: Date.now })
    createdAt: Date;
}

export const OrderSchema = SchemaFactory.createForClass(Order);