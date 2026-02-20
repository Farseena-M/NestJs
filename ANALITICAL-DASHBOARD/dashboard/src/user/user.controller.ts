import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/createUserDto';
import { CreateOrderDto } from './dto/createOrderDto';
import { User } from './model/user.schema';
import { UpdateUserDto } from './dto/updateUserDto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post()
  async createUser(@Body() body: CreateUserDto) {
    try {
      const user = await this.userService.Create(body)
      return {
        message: ' User created successfully',
        data: user,
      };
    } catch (error) {
      console.log(error);

      return {
        message: 'User creation failed',
      };
    }
  }


  @Post('order/:userId')
  async createOrder(
    @Param('userId') userId: string,
    @Body() createOrderDto: CreateOrderDto,
  ) {
    const { productIds, createdAt } = createOrderDto;
    return this.userService.createOrder(userId, productIds, createdAt);
  }



  @Get('top-customers')
  async getTopCustomers() {
    return this.userService.findTopCustomers();
  }


  @Get('daily-revenue')
  async getDailyRevenueReport() {
    return this.userService.getDailyRevenueReport();
  }


  @Get()
  async findByIdAndEmail(@Body() body: { id?: string; email?: string }): Promise<User> {
    const { id, email } = body;
    return this.userService.findByIdOrEmail(id, email);
  }


  @Put(':id')
  async updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    try {
      const user = await this.userService.updateUser(id, body);
      return { message: 'User updated successfully', data: user };
    } catch (error) {
      console.log(error);
      return { message: 'User update failed' };
    }
  }


  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    try {
      const result = await this.userService.deleteUser(id);
      return { message: 'User deleted successfully', data: result };
    } catch (error) {
      console.log(error);
      return { message: 'User deletion failed' };
    }
  }


  @Get('search')
  async findByNameOrEmail(
    @Query('name') name?: string,
    @Query('email') email?: string,
  ): Promise<User> {
    return this.userService.searchByNameOrEmail(name, email);
  }


  @Get('recent')
  async getRecentUsers() {
    const users = await this.userService.findRecentUsers();
    return {
      message: 'Users created in the last 30 days',
      data: users,
    };
  }



  @Get('ordered/:userId')
  getOrdersByUser(@Param('userId') userId: string) {
    return this.userService.getOrdersByUser(userId);
  }



  @Get('user-orders')
  totalOrdersPerUser() {
    return this.userService.totalOrdersPerUser();
  }


  @Get('total-revenue')
  totalRevenue() {
    return this.userService.totalRevenue();
  }


  @Get('daily-revenue')
  dailyRevenue() {
    return this.userService.dailyRevenueReport();
  }


  @Get('monthly-sales')
  monthlySales() {
    return this.userService.monthlySalesReport();
  }

}
