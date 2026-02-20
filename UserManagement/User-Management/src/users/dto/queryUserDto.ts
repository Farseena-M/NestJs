import { IsOptional, IsString, IsNumberString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QueryUserDto {
  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ description: 'Search by name or email' })
  search?: string;

  @IsOptional()
  @IsNumberString()
  @ApiPropertyOptional({ description: 'Page number', default: '1' })
  page?: string;

  @IsOptional()
  @IsNumberString()
  @ApiPropertyOptional({ description: 'Number of items per page', default: '10' })
  limit?: string;
}
