import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { ApiService } from './api.service';


@Controller('api')
export class ApiController {
  constructor(private readonly apiService: ApiService) { }


  @Get('external')
  async getExternalData() {
    const data = await this.apiService.getData();
    return {
      message: 'External data fetched successfully.',
      data,
    };
  }




  @Get(':id')
  async getCommentById(@Param('id', ParseIntPipe) id: number) {
    const data = await this.apiService.getById(id);
    return {
      message: `Comment with ID ${id} fetched successfully.`,
      data,
    };
  }

}
