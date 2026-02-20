import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';


export type ColumnDocument = Column & Document;



@Schema()
export class Column extends Document {
    @Prop({ required: true })
    title: string;

    @Prop({ type: [{ type: Types.ObjectId, ref: 'Card' }] })
    cards: Types.ObjectId[];
}

export const ColumnSchema = SchemaFactory.createForClass(Column);
