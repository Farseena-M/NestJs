import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { CreateCustomerDto } from './dto/createCustomerDto';
import { Customer, CustomerDocument } from './models/customerSchema';
import { Model } from 'mongoose';


@Injectable()
export class CustomerService {
    constructor(@InjectModel(Customer.name) private customerModel: Model<CustomerDocument>) { }
    async Create(createUserDto: CreateCustomerDto): Promise<Customer> {
        const existingUser = await this.customerModel.findOne({ email: createUserDto.email });
        if (existingUser) {
            throw new BadRequestException('Email already exists');
        }

        const newUser = new this.customerModel({
            ...createUserDto,
        });

        return newUser.save();
    }

    async getAllCustomers() {
        return await this.customerModel.find();
    }


    async getCustomerById(id: string): Promise<Customer | null> {
        return this.customerModel.findById(id);
    }

    async updateCustomer(id: string, updateData: Partial<CreateCustomerDto>): Promise<Customer | null> {
        const updatedFields = { ...updateData };

        return this.customerModel.findByIdAndUpdate(id, updatedFields, { new: true });
    }

    async deleteCustomer(id: string): Promise<Customer | null> {
        return this.customerModel.findByIdAndDelete(id);
    }

    async getCustomersWithUsers() {
        return await this.customerModel.aggregate([
            {
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'userInfo',
                },
            },
            {
                $unwind: '$userInfo',
            },
            {
                $project: {
                    _id: 1,
                    phone: 1,
                    'userInfo.name': 1,
                    'userInfo.email': 1,
                    'userInfo.role': 1,
                },
            },
        ]);
    }
}
