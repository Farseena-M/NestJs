import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Business, BusinessDocument } from './models/businessSchema';
import { CreateBusinessDto } from './dto/CreateBusinessDto';

@Injectable()
export class BusinessService {
    constructor(@InjectModel(Business.name) private businessModel: Model<BusinessDocument>) { }
    async create(dto: CreateBusinessDto): Promise<BusinessDocument> {
        const existingBusiness = await this.businessModel.findOne({ name: dto.name });
        if (existingBusiness) {
            throw new BadRequestException('Business already exists');
        }
        const newBusiness = await this.businessModel.create(dto);
        return newBusiness;
    }

    async getAllBussiness() {
        return await this.businessModel.find().populate('customerId', 'name address');
    }
}
