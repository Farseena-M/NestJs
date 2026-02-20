import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
// import { JwtAuthGuard } from './auth/auth.guard';
// import { RolesGuard } from './auth/roles.guard';
// import { APP_GUARD } from '@nestjs/core';
import { ApiModule } from './api/api.module';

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
    UsersModule, AuthModule, ApiModule],
  controllers: [AppController],
  providers: [AppService],
  // providers: [AppService,
  //   {
  //     provide: APP_GUARD,
  //     useClass: JwtAuthGuard,
  //   },
  //   {
  //     provide: APP_GUARD,
  //     useClass: RolesGuard,
  //   },
  // ],
})
export class AppModule { }
