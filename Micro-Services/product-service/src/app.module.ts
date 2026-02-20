import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './model/product.schema';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
  MongooseModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const uri = configService.get<string>('MONGO_URI');
      console.log('✅ Connecting to MongoDB at:', uri);
      return { uri };
    }
  }),
  MongooseModule.forFeature([
    { name: Product.name, schema: ProductSchema },
  ])],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
