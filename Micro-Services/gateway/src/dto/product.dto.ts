import { Type } from 'class-transformer';
import { IsString, IsNumber } from 'class-validator';

export class CreateProductDto {
    @IsString()
    name: string;

    @Type(() => Number)
    @IsNumber()
    price: number;
}
