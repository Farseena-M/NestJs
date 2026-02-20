import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/createUserDto';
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




  @Get()
  async getAllUsers() {
    try {
      const user = await this.userService.getAllUser()
      return {
        message: ' User fetched successfully',
        data: user,
      };
    } catch (error) {
      console.log(error);

      return {
        message: 'User fetching failed',
      };
    }
  }


  @Get('redis')
  async getRedis() {
    try {
      const redis = await this.userService.getRedis()
      return {
        message: ' redis fetched successfully',
        data: redis,
      };
    } catch (error) {
      console.log(error);

      return {
        message: 'redis fetching failed',
      };
    }
  }




  @Get('rediss')
  async getRediss() {
    try {
      const redis = await this.userService.getRedis()
      return {
        message: ' redis fetched successfully',
        data: redis,
      };
    } catch (error) {
      console.log(error);

      return {
        message: 'redis fetching failed',
      };
    }
  }




  @Get(':id')
  async getUserById(@Param('id') id: string) {
    try {
      const user = await this.userService.getUserById(id);
      return { message: 'User fetched by their id  successfully', data: user };
    } catch (error) {
      return { message: error.message || 'User fetch failed' };
    }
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
}
