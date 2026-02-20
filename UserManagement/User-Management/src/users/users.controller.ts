import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/createUserDto';
import { JwtAuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role, User, UserDocument } from './models/userSchema';
import { UpdateUserDto } from './dto/updateUserDto';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { ApiBadRequestResponse, ApiBearerAuth, ApiCreatedResponse, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { QueryUserDto } from './dto/queryUserDto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  @ApiOperation({ summary: `User Creation` })
  @ApiCreatedResponse({ description: `The user has been successfully created.`, type: User })
  @ApiBadRequestResponse({ description: `User cannot register.Try again!` })
  async Register(@Body() body: CreateUserDto) {
    try {
      const userDocument = await this.usersService.Register(body) as UserDocument;
      const userObject = userDocument.toObject();

      userObject._id = userObject._id.toString();

      const user = plainToInstance(User, userObject);
      const plainUser = instanceToPlain(user);

      return {
        message: '✅ User created successfully',
        data: plainUser,
      };
    } catch (error) {
      console.error(error);
      return {
        message: '❌ User creation failed',
      };
    }
  }


  @ApiOperation({ summary: `Get all users` })
  @ApiResponse({ description: 'Users fetched successfully' })
  @ApiBadRequestResponse({ description: `User fetching failed.Try again!` })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  @Get()
  async getAllUsers(@Query() query: QueryUserDto) {
    try {
      const page = query.page ? parseInt(query.page) : undefined;
      const limit = query.limit ? parseInt(query.limit) : undefined;

      const result = await this.usersService.getAllUsers(page, limit, query.search);

      return {
        message: '✅ Users fetched successfully',
        data: result.users,
        pagination: {
          total: result.total
        },
      };
    } catch (error) {
      console.log(error);
      return {
        message: '❌ User fetching failed',
      };
    }
  }


  @ApiOperation({ summary: `Get user by id` })
  @ApiResponse({ description: 'User fetched successfully' })
  @ApiBadRequestResponse({ description: `Failed to fetch user.Try again!` })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  @Get(':id')
  async getUserById(@Param('id') id: string) {
    try {
      const user = await this.usersService.getUserById(id);
      if (!user) {
        return { message: '❌ User not found' };
      }
      return { message: '✅ User fetched successfully', data: user };
    } catch (error) {
      console.log(error);
      return { message: '❌ Failed to fetch user' };
    }
  }



  @ApiOperation({ summary: `Update the user` })
  @ApiResponse({ description: 'User updated successfully', type: [UpdateUserDto] })
  @ApiBadRequestResponse({ description: `User update failed.Try again!` })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  @Patch(':id')
  async updateUser(@Param('id') id: string, @Body() body: UpdateUserDto) {
    try {
      const user = await this.usersService.updateUser(id, body);
      return { message: '✅ User updated successfully', data: user };
    } catch (error) {
      console.log(error);
      return { message: '❌ User update failed' };
    }
  }

  @ApiOperation({ summary: `Delete the user` })
  @ApiResponse({ description: 'User deleted successfully' })
  @ApiBadRequestResponse({ description: `User deletion failed.Try again!` })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERADMIN)
  @Delete(':id')
  async deleteUser(@Param('id') id: string) {
    try {
      const result = await this.usersService.deleteUser(id);
      return { message: '✅ User deleted successfully', data: result };
    } catch (error) {
      console.log(error);
      return { message: '❌ User deletion failed' };
    }
  }
}
