import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from 'src/users/models/userSchema';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { OtpLogin } from './model/otpLoginSchema';
import { OtpOnlyLoginDto } from './dto/otpLoginDto';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService, private configService: ConfigService,
        @InjectModel(User.name) private userModel: Model<UserDocument>,
        @InjectModel(OtpLogin.name) private otpLoginModel: Model<OtpLogin>
    ) { }

    async validateUser(email: string, password: string): Promise<UserDocument> {
        const user = await this.userModel.findOne({ email });
        if (!user) throw new UnauthorizedException('Invalid credentials');

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) throw new UnauthorizedException('Invalid credentials');

        return user;
    }



    async verifyOtpOnly(otp: string): Promise<UserDocument> {
        const user = await this.userModel.findOne({ otp });

        if (!user) {
            throw new UnauthorizedException('Invalid OTP');
        }
        if (!user.otpExpiresAt || user.otpExpiresAt < new Date()) {
            throw new UnauthorizedException('OTP expired');
        }

        user.otp = undefined;
        user.otpExpiresAt = undefined;
        await user.save();

        return user;
    }



    async loginWithOtp(dto: OtpOnlyLoginDto): Promise<User> {
        const otpRecord = await this.otpLoginModel.findOne({
            otp: dto.otp,
            expiresAt: { $gt: new Date() },
        });

        if (!otpRecord) {
            throw new UnauthorizedException('Invalid or expired OTP');
        }

        const user = await this.userModel.findById(otpRecord.userId);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        await this.otpLoginModel.deleteOne({ _id: otpRecord._id });

        return user;
    }
}
