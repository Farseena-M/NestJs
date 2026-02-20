import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type BoardDocument = Board & Document;



@Schema({ timestamps: true, versionKey: 'version' })
export class Board extends Document {
    @Prop({ required: true })
    title: string;

    @Prop({ type: [{ type: Types.ObjectId, ref: 'Column' }] })
    columns: Types.ObjectId[];

    @Prop()
    version: number;
}

export const BoardSchema = SchemaFactory.createForClass(Board);
