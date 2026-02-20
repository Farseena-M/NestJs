import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CreateProductDto } from './dto/product.dto';
import { UpdateProductDto } from './dto/update.productDto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  // @MessagePattern({ cmd: 'get_products' })
  // getUsers() {
  //   return this.appService.getProducts();
  // }

  @MessagePattern({ cmd: 'create_product' })
  createProduct(data: CreateProductDto) {
    return this.appService.createProducts(data);
  }


  @MessagePattern({ cmd: 'fetch_products' })
  getProducts() {
    return this.appService.getProducts();
  }


  @MessagePattern({ cmd: 'update_product' })
  updateProduct(data: { id: string; update: UpdateProductDto }) {
    return this.appService.updateProduct(data.id, data.update);
  }


  @MessagePattern({ cmd: 'delete_product' })
  deleteProduct(@Payload() id: string) {
    return this.appService.deleteProduct(id);
  }
}
