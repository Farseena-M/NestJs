import { ApiProperty } from '@nestjs/swagger';
import { IsMongoId, IsOptional, IsString, Matches } from 'class-validator';

export class CreateCustomerDto {
  @IsString({ message: 'Name must be a string' })
    @ApiProperty({ description: `The name of the customer`, example: `ddd Lee` })
  readonly name: string;


  @Matches(
    /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
    { message: 'Email must be a valid format with special characters' }
  )
  @ApiProperty({ description: `The email of the customer`, example: `ddlee@gmail.com` })
  readonly email: string;


  @Matches(/^\d{10}$/, {
    message: 'Phone number must be exactly 10 digits',
  })
  @ApiProperty({ description: `The phone number of the customer`, example: `9876543234` })
  phone?: string;


  @IsOptional()
  @IsString({ message: 'Address must be a string' })
  @ApiProperty({ description: `The address of the customer`, example: `22B Badkker Street, London, UK` })
  address?: string;


  @IsMongoId({ message: 'User ID must be a valid MongoDB ObjectId' })
  @ApiProperty({ description: `The id of the user`, example: `685d149cfc6f4f61ade3fc25` })
  readonly userId: string;

}