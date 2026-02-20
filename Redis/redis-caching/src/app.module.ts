import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CacheModule } from '@nestjs/cache-manager';
import { createKeyv } from '@keyv/redis';
// import * as redisStore from 'cache-manager-ioredis';


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
  // CacheModule.register({
  //   isGlobal: true,
  //   store: redisStore,
  //   host: 'localhost',
  //   port: 6379,
  //   ttl: 300,
  // }),

  CacheModule.registerAsync({
    isGlobal: true,
    useFactory: async () => {
      return {
        stores: [
          createKeyv('redis://redis:6379'),
        ],
      };
    },
  }),

  MongooseModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const uri = configService.get<string>('MONGO_URI');
      console.log('✅ Connecting to MongoDB at:', uri);
      return { uri };
    }
  }), UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
