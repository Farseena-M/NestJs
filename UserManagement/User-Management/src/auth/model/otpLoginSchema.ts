import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';
import { User } from '../../users/models/userSchema'

@Schema({ timestamps: true })
export class OtpLogin extends Document {
    @Prop({ required: true, unique: true })
    otp: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    userId: mongoose.Types.ObjectId;

    @Prop({ required: true })
    expiresAt: Date;
}

export const OtpLoginSchema = SchemaFactory.createForClass(OtpLogin);
