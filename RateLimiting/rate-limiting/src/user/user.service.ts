import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './model/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/createUserDto';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>,
    ) { }


    async Create(createUserDto: CreateUserDto): Promise<UserDocument> {
        const existingUser = await this.userModel.findOne({ email: createUserDto.email });
        if (existingUser) {
            throw new BadRequestException('Email already exists');
        }
        const user = new this.userModel(createUserDto)
        return await user.save();
    }





    async getAllUser() {
        try {
            const users = await this.userModel.find().lean();
            return users;
        } catch (error) {
            console.error(' Error fetching users:', error);
            throw new Error('Failed to fetch users');
        }
    }

}
