import { Module } from '@nestjs/common';
import { ApiService } from './api.service';
import { ApiController } from './api.controller';
import { HttpModule } from '@nestjs/axios'
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [HttpModule.registerAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
      const token = configService.get<string>('CAT_API_KEY');
      if (!token) {
        throw new Error('CAT_API_KEY is missing in .env file!');
      }

      return {
        baseURL: 'https://api.thecatapi.com',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': token
        },
      };
    }
  }),
  ],
  controllers: [ApiController],
  providers: [ApiService]
})
export class ApiModule { }
