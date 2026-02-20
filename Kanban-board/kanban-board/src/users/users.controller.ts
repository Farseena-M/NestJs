import { Body, Controller, Post } from "@nestjs/common";
import { CreateUserDto } from "./dto/createUserDto";
import { UsersService } from "./users.service";
import { UserDocument } from "./models/userSchema";


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  async Register(@Body() body: CreateUserDto) {
    try {
      const userDocument = await this.usersService.Register(body) as UserDocument;

      return {
        message: '✅ User created successfully',
        data: userDocument
      };
    } catch (error) {
      console.error(error);
      return {
        message: '❌ User creation failed',
      };
    }
  }
}