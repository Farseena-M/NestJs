import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsMongoId } from 'class-validator';

export class CreateBusinessDto {
    @IsNotEmpty({ message: 'Business name is required' })
    @IsString({ message: 'Business name must be a string' })
    @ApiProperty({ description: `The name of the business`, example: `Gloexx Solutions` })
    name: string;

    @IsOptional()
    @IsString({ message: 'Address must be a string' })
    @ApiProperty({ description: `The address of the business`, example: `456 Entrprise Road` })
    address?: string;

    @IsNotEmpty({ message: 'Customer ID is required' })
    @IsMongoId({ message: 'Customer ID must be a valid MongoDB ObjectId' })
    @ApiProperty({ description: `The id of the customer`, example: `685bc7604fafc9a7023f5632` })
    customerId: string;
}
