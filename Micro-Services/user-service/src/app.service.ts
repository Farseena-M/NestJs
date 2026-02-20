import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './model/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/user.dto';
import { UpdateUserDto } from './dto/update.userDto';

@Injectable()
export class AppService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

  // getUsers() {
  //   return [
  //     { id: 1, name: 'Alice' },
  //     { id: 2, name: 'Bob' },
  //   ];
  // }

  async createUsers(createUserDto: CreateUserDto) {
    return this.userModel.create(createUserDto)
  }

  async getUser() {
    return this.userModel.find().exec();
  }

  async updateUser(id: string, update: UpdateUserDto) {
    return this.userModel.findByIdAndUpdate(id, update, { new: true }).exec();
  }

  async deleteUser(id: string) {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
