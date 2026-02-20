import { IsMongoId, IsNumber, Min, ArrayNotEmpty, ArrayUnique, IsDateString } from 'class-validator';

export class CreateOrderDto {
    @IsMongoId()
    userId: string;

    @ArrayNotEmpty()
    @ArrayUnique()
    @IsMongoId({ each: true })
    productIds: string[];

    @IsNumber()
    @Min(0)
    totalAmount: number;

    @IsDateString()
    createdAt?: string;
}
