import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './model/user.schema';
import { Model, Types } from 'mongoose';
import { CreateUserDto } from './dto/createUserDto';
import { Order } from './model/order.schema';
import { CreateOrderDto } from './dto/createOrderDto';
import { Product } from 'src/product/model/product.schema';
import { UpdateUserDto } from './dto/updateUserDto';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>,
        @InjectModel(Order.name) private orderModel: Model<Order>,
        @InjectModel(Product.name) private readonly productModel: Model<Product>,
        private readonly eventEmitter: EventEmitter2
    ) { }

    async Create(createUserDto: CreateUserDto): Promise<UserDocument> {
        const existingUser = await this.userModel.findOne({ email: createUserDto.email });
        if (existingUser) {
            throw new BadRequestException('Email already exists');
        }
        const user = new this.userModel(createUserDto)
        const newUser = await user.save();
        this.eventEmitter.emit(
            'user.created', { name: newUser.name }
        )
        return newUser;
    }


    async createOrder(userId: string, productIds: string[], createdAt?: string): Promise<Order> {
        const objectIds = productIds.map(id => new Types.ObjectId(id));
        const products = await this.productModel.find({ _id: { $in: objectIds } });

        const totalAmount = products.reduce((sum, product) => {
            const price = product.price;

            if (typeof price !== 'number' || isNaN(price)) {
                throw new Error(`Invalid or missing price for product ${product._id}`);
            }

            return sum + price;
        }, 0);

        const orderData = new this.orderModel({
            userId: new Types.ObjectId(userId),
            productIds: objectIds,
            totalAmount,
        });

        if (createdAt) {
            orderData.createdAt = new Date(createdAt);
        }

        const order = new this.orderModel(orderData);
        return order.save();
    }


    async findTopCustomers() {
        return this.orderModel.aggregate([
            {
                $group: {
                    _id: '$userId',
                    totalSpent: { $sum: '$totalAmount' },
                },
            },
            { $sort: { totalSpent: -1 } },
            { $limit: 5 },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'user',
                },
            },
            { $unwind: '$user' },
            {
                $project: {
                    _id: 0,
                    userId: '$_id',
                    totalSpent: { $round: ['$totalSpent', 2] },
                    name: '$user.name',
                    email: '$user.email',
                },
            },
        ]);
    }



    async getDailyRevenueReport() {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const now = new Date();
        // First day of current month
        // const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        // console.log(startOfCurrentMonth);


        // First day of last month
        // const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        // console.log(startOfLastMonth);

        return this.orderModel.aggregate([
            {
                $match: {
                    createdAt: { $gte: thirtyDaysAgo },
                    // createdAt: {
                    //     $gte: startOfLastMonth,
                    //     $lt: startOfCurrentMonth,
                    // },
                },
            },
            {
                $group: {
                    _id: {
                        $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
                    },
                    totalRevenue: { $sum: "$totalAmount" },
                    orderCount: { $sum: 1 },
                },
            },
            {
                $sort: { _id: 1 },
            },
        ]);
    }



    async findByIdOrEmail(id?: string, email?: string): Promise<User> {
        if (!id && !email) {
            throw new NotFoundException('Either ID or email must be provided');
        }

        const user = await this.userModel.findOne({
            $or: [
                ...(id ? [{ _id: id }] : []),
                ...(email ? [{ email }] : []),
            ],
        });

        if (!user) {
            throw new NotFoundException('User not found with given ID or email');
        }

        return user;
    }



    async updateUser(id: string, updateData: Partial<UpdateUserDto>): Promise<User | null> {
        const updatedFields = { ...updateData };

        return this.userModel.findByIdAndUpdate(id, updatedFields, { new: true });
    }

    async deleteUser(id: string): Promise<User | null> {
        return this.userModel.findByIdAndDelete(id);
    }


    async searchByNameOrEmail(name?: string, email?: string): Promise<User> {
        if (!name && !email) {
            throw new BadRequestException('Provide at least name or email');
        }

        const user = await this.userModel.findOne({
            $or: [
                ...(name ? [{ name: new RegExp(name, 'i') }] : []),
                ...(email ? [{ email }] : []),
            ],
        });

        if (!user) {
            throw new NotFoundException('User not found');
        }

        return user;
    }


    async findRecentUsers(): Promise<User[]> {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        return this.userModel.find({
            createdAt: { $gte: thirtyDaysAgo },
        });
    }




    async getOrdersByUser(userId: string) {
        return this.orderModel
            .find({ userId: new Types.ObjectId(userId) })
            .populate({
                path: 'productIds',
                model: 'Product',
            })
            .exec();
    }




    async totalOrdersPerUser() {
        return this.orderModel.aggregate([
            { $group: { _id: '$userId', totalOrders: { $sum: 1 } } }
        ]);
    }


    async totalRevenue() {
        return this.orderModel.aggregate([
            { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } }
        ]);
    }


    async dailyRevenueReport() {
        return this.orderModel.aggregate([
            {
                $group: {
                    _id: {
                        $dateToString: { format: '%Y-%m-%d', date: '$createdAt' }
                    },
                    revenue: { $sum: '$totalAmount' },
                    orderCount: { $sum: 1 }
                }
            },
        ]);
    }


    async monthlySalesReport() {
        return this.orderModel.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    revenue: { $sum: '$totalAmount' },
                    orderCount: { $sum: 1 }
                }
            },
            { $sort: { '_id.year': 1, '_id.month': 1 } }
        ]);
    }
}
