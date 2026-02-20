import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Exclude } from 'class-transformer';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

export enum Role {
    ADMIN = 'admin',
    SUPERADMIN = 'superAdmin'
}


@Schema({ timestamps: true })
export class User {

    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Exclude()
    @Prop({ required: true })
    password: string;

    @Prop({ type: String, enum: Role, default: Role.ADMIN })
    role: Role;

    @Prop({ required: false, unique: true, sparse: true })
    otp?: string;

    @Prop({ type: Date, expires: 60 })
    otpExpiresAt?: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.set('strict', true);