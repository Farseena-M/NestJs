import { Body, Controller, Get, Post } from '@nestjs/common';
import { BusinessService } from './business.service';
import { CreateBusinessDto } from './dto/CreateBusinessDto';
import { ApiBadRequestResponse, ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('business')
export class BusinessController {
  constructor(private readonly businessService: BusinessService) { }
  @Post()
  @ApiOperation({ summary: `Create the business` })
  @ApiResponse({ description: 'Business created successfully', type: [CreateBusinessDto] })
  @ApiBadRequestResponse({ description: `Business creation failed.Try again!` })
  async create(@Body() body: CreateBusinessDto) {
    try {
      const business = await this.businessService.create(body);

      return {
        message: '✅ Business created successfully',
        data: business,
      };
    } catch (error) {
      console.error(error);
      return {
        message: '❌ Business creation failed',
      };
    }
  }

  @Get()
  @ApiOperation({ summary: `Get all business` })
  @ApiResponse({ description: 'bussiness fetched successfully' })
  @ApiBadRequestResponse({ description: `bussiness fetching failed.Try again!` })
  async getAllBusiness() {
    try {
      const bussiness = await this.businessService.getAllBussiness();
      return {
        message: '✅ bussiness fetched successfully',
        data: bussiness,
      };
    } catch (error) {
      console.log(error);
      return {
        message: '❌ bussiness fetching failed',
      };
    }
  }

}
