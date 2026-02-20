import { Body, Controller, Delete, Get, Inject, Param, Post, Put } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { map, Observable } from 'rxjs';
import { CreateUserDto } from './dto/user.dto';
import { UpdateUserDto } from './dto/update.userDto';
import { CreateProductDto } from './dto/product.dto';
import { UpdateProductDto } from './dto/update.productDto';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(@Inject(`USER_SERVICE`) private readonly userServiceClient: ClientProxy,
    @Inject(`PRODUCT_SERVICE`) private readonly productServiceClient: ClientProxy,
    private readonly appService: AppService
  ) { }


  @Get()
  getRoot(): any {
    return this.appService.getHello();
  }


  // @Get('users')
  // getUsers(): Observable<any> {
  //   return this.userServiceClient.send({ cmd: 'get_users' }, {});
  // }

  // @Get('products')
  // getProducts(): Observable<any> {
  //   return this.productServiceClient.send({ cmd: 'get_products' }, {});
  // }

  @Post('users')
  createUser(@Body() createUserDto: CreateUserDto): Observable<any> {
    try {
      return this.userServiceClient.send({ cmd: 'create_users' }, createUserDto)

    } catch (error) {
      console.error('❌ Error from user-service:', error);
      throw error;
    }
  }


  @Get('users')
  getUsers(): Observable<any> {
    try {
      const retry = this.userServiceClient.send({ cmd: 'fetch_users' }, {})
      return this.appService.withRetry(retry)
      // return this.userServiceClient.send({ cmd: 'fetch_users' }, {})

    } catch (error) {
      console.error('❌ Error from user-service:', error);
      throw error;
    }
  }



  @Put('users/:id')
  updateUsers(@Param('id') id: string,
    @Body() updateData: UpdateUserDto): Observable<any> {
    try {
      return this.userServiceClient.send({ cmd: 'update_users' }, { id, update: updateData })

    } catch (error) {
      console.error('❌ Error from user-service:', error);
      throw error;
    }
  }




  @Delete('users/:id')
  deleteUsers(@Param('id') id: string): Observable<any> {
    try {
      return this.userServiceClient
        .send({ cmd: 'delete_user' }, id)
        .pipe(
          map(() => ({ message: 'User deleted successfully', userId: id }))
        );

    } catch (error) {
      console.error('❌ Error from user-service:', error);
      throw error;
    }
  }


  @Post('products')
  createProduct(@Body() createProductDto: CreateProductDto): Observable<any> {
    try {
      return this.productServiceClient.send({ cmd: 'create_product' }, createProductDto)

    } catch (error) {
      console.error('❌ Error from product-service:', error);
      throw error;
    }
  }


  @Get('products')
  getProducts(): Observable<any> {
    try {
      return this.productServiceClient.send({ cmd: 'fetch_products' }, {})

    } catch (error) {
      console.error('❌ Error from product-service:', error);
      throw error;
    }
  }


  @Put('products/:id')
  updateProduct(@Param('id') id: string,
    @Body() updateData: UpdateProductDto): Observable<any> {
    try {
      return this.productServiceClient.send({ cmd: 'update_product' }, { id, update: updateData })

    } catch (error) {
      console.error('❌ Error from product-service:', error);
      throw error;
    }
  }




  @Delete('products/:id')
  deleteProduct(@Param('id') id: string): Observable<any> {
    try {
      return this.productServiceClient
        .send({ cmd: 'delete_product' }, id)
        .pipe(
          map(() => ({ message: 'product deleted successfully', userId: id }))
        );

    } catch (error) {
      console.error('❌ Error from product-service:', error);
      throw error;
    }
  }
}
