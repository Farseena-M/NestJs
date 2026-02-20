import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/createUser.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post()
  async createUser(@Body() body: CreateUserDto) {
    try {
      const user = await this.userService.UserSignup(body)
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

}
