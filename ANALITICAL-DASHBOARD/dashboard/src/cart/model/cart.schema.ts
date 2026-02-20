import { Prop, Schema } from "@nestjs/mongoose";
import mongoose from "mongoose";
import { Product } from "src/product/model/product.schema";
import { User } from "src/user/model/user.schema";

@Schema({ timestamps: true })
export class Cart {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user: User;

    @Prop([{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }])
    products: Product[];
}
