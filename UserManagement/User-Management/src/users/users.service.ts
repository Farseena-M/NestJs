import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './models/userSchema';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/createUserDto';
import * as bcrypt from 'bcrypt';
import { MailService } from '../mail/mail.service';
import { OtpLogin } from '../auth/model/otpLoginSchema';


@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>,
        @InjectModel(OtpLogin.name) private otpLoginModel: Model<OtpLogin>,
        private readonly mailService: MailService
    ) { }
    async Register(createUserDto: CreateUserDto): Promise<UserDocument> {
        const existingUser = await this.userModel.findOne({ email: createUserDto.email });
        if (existingUser) {
            throw new BadRequestException('Email already exists');
        }

        const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiresAt = new Date(Date.now() + 60 * 1000);
        await this.mailService.sendOtpEmail(createUserDto.email, otp);

        const newUser = new this.userModel({
            ...createUserDto,
            password: hashedPassword,
            // otp,
            // otpExpiresAt
        });

        // return newUser.save();
        const savedUser = await newUser.save();
        await this.otpLoginModel.create({
            otp,
            userId: savedUser._id,
            expiresAt: otpExpiresAt
        });

        return savedUser;
    }

    async getAllUsers(page?: number, limit?: number, search?: string) {
        const query: any = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
            ];
        }

        if (page && limit) {
            const skip = (page - 1) * limit;
            const users = await this.userModel.find(query).skip(skip).limit(limit);
            const total = await this.userModel.countDocuments(query);
            return { users, total };
        }

        const users = await this.userModel.find(query);
        const total = await this.userModel.countDocuments(query);
        return { users, total };
    }


    async getUserById(id: string): Promise<User | null> {
        return this.userModel.findById(id);
    }

    async updateUser(id: string, updateData: Partial<CreateUserDto>): Promise<User | null> {
        const updatedFields = { ...updateData };

        if (updatedFields.password) {
            updatedFields.password = await bcrypt.hash(updatedFields.password, 10);
        }

        return this.userModel.findByIdAndUpdate(id, updatedFields, { new: true });
    }

    async deleteUser(id: string): Promise<User | null> {
        return this.userModel.findByIdAndDelete(id);
    }
}
