import { Body, Controller } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateUserDto } from './dto/user.dto';
import { UpdateUserDto } from './dto/update.userDto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  // @MessagePattern({ cmd: 'get_users' })
  // getUsers() {
  //   return this.appService.getUsers();
  // }

  @MessagePattern({ cmd: 'create_users' })
  createUsers(data: CreateUserDto) {
    return this.appService.createUsers(data);
  }


  @MessagePattern({ cmd: 'fetch_users' })
  getUsers() {
    console.log('📥 User microservice received fetch_users request');
    return this.appService.getUser();
  }


  @MessagePattern({ cmd: 'update_users' })
  updateUsers(data: { id: string; update: UpdateUserDto }) {
    return this.appService.updateUser(data.id, data.update);
  }


  @MessagePattern({ cmd: 'delete_user' })
  deleteUser(@Payload() id: string) {
    return this.appService.deleteUser(id);
  }


}
