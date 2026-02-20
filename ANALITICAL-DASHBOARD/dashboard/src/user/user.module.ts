import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { User, UserSchema } from './model/user.schema';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from 'src/product/model/product.schema';
import { Order, OrderSchema } from './model/order.schema';
import { UserListener } from './Listener/user.listener';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema },
    { name: Order.name, schema: OrderSchema },
    { name: Product.name, schema: ProductSchema }
    ])],
  controllers: [UserController],
  providers: [UserService, UserListener],
})
export class UserModule { }
