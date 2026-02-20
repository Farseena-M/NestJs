import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './model/user.schema';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/createUserDto';
import { UpdateUserDto } from './dto/updateUserDto';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
// import { createClient } from 'redis';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>,
        @Inject(CACHE_MANAGER) private cacheManager: Cache
    ) { console.log('CacheManager instance:', this.cacheManager.stores); }

    async Create(createUserDto: CreateUserDto): Promise<UserDocument> {
        const existingUser = await this.userModel.findOne({ email: createUserDto.email });
        if (existingUser) {
            throw new BadRequestException('Email already exists');
        }
        const user = new this.userModel(createUserDto)
        return await user.save();
    }





    async getAllUser() {
        try {
            const users = await this.userModel.find().lean();
            const cached = await this.cacheManager.set('users', users);
            console.log(`cached`, cached);
            if (cached) {
                await this.cacheManager.get('users');
                console.log(' Returned from Redis cache:', cached);
                return cached;
            }
            console.log(' Stored fresh users in Redis', users);
            return users;
        } catch (error) {
            console.error(' Error fetching users:', error);
            throw new Error('Failed to fetch users');
        }
    }







    async getRedis() {
        // const client = createClient({
        //     socket: {
        //         host: 'redis', 
        //         port: 6379,
        //     },
        // });

        // client.on('connect', () => console.log('✅ Redis connected!'));
        // client.on('error', (err) => console.error('❌ Redis error:', err));

        // try {
        //     await client.connect();
        //     console.log('✅ Connected and ready to use Redis.');

        //     await client.set('test:key', 'hello');
        //     const value = await client.get('test:key');
        //     console.log('🔑 Fetched from Redis:', value);

        //     await client.quit();
        // } catch (err) {
        //     console.error('❌ Connection failed:', err);
        // }
        // return client;

        const store = (this.cacheManager as any).store;

        // Check if store has a redis client (ioredis)
        const redisClient = store?.getClient?.() || store?.client;

        if (!redisClient) {
            console.error('❌ Redis client not found on store');
            return;
        }

        const keys = await redisClient.keys('*');
        console.log('📦 Redis Keys:', keys);
        return keys;
    }


    async getRediss() {
        return await this.cacheManager.get('name')
    }



    async getUserById(id: string) {
        const user = await this.userModel.findById(id)
        await this.cacheManager.get(`users${id}`)
        return user;
    }



    async updateUser(id: string, updateData: Partial<UpdateUserDto>): Promise<User | null> {
        const updatedFields = { ...updateData };

        const updated = this.userModel.findByIdAndUpdate(id, updatedFields, { new: true });
        return this.cacheManager.set('users', updated)
    }



    async deleteUser(id: string): Promise<User | null> {
        const user = this.userModel.findByIdAndDelete(id);
        await this.cacheManager.del(`users`)
        return user;
    }

}
