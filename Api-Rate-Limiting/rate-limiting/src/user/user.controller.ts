import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/createUserDto';
import { Throttle } from '@nestjs/throttler';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post()
  async createUser(@Body() body: CreateUserDto) {
    try {
      const user = await this.userService.Create(body);
      return {
        message: 'User created successfully',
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
  // @Throttle({ default: { limit: 3, ttl: 60000 } })
  async getAllUsers() {
    try {
      const user = await this.userService.getAllUser();
      return {
        message: 'User fetched successfully',
        data: user,
      };
    } catch (error) {
      console.log(error);
      return {
        message: 'User fetching failed',
      };
    }
  }
}
