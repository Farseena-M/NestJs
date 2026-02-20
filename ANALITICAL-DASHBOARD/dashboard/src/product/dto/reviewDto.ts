import { IsString, IsNotEmpty, IsNumber, Min, Max, IsMongoId } from 'class-validator';

export class CreateReviewDto {
    @IsString()
    @IsNotEmpty()
    review: string;

    @IsNumber()
    @Min(1)
    @Max(5)
    rating: number;

    @IsMongoId()
    productId: string;

    @IsMongoId()
    userId: string;
}
