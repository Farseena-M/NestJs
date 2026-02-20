import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './models/userSchema';
import { ConfigModule } from '@nestjs/config';
import { MailModule } from '../mail/mail.module';
import { OtpLogin, OtpLoginSchema } from '../auth/model/otpLoginSchema';

@Module({
  imports: [
    ConfigModule,
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema },
    { name: OtpLogin.name, schema: OtpLoginSchema }
    ]),
    MailModule
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule { }
