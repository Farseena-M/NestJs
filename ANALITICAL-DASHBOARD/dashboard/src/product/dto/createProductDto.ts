import { Type } from 'class-transformer';
import { IsString, IsNumber, IsOptional, IsMongoId, IsDateString } from 'class-validator';

export class CreateProductDto {
    @IsString()
    name: string;

    @IsMongoId({ message: 'Category must be a valid Mongo ID' })
    category: string;

    @Type(() => Number)
    @IsNumber()
    price: number;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    stock?: number;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsString()
    image?: string;

    @IsOptional()
    @IsString()
    document?: string;

    @IsDateString()
    createdAt?: string;

}
