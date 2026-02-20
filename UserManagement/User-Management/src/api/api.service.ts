import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios'

@Injectable()
export class ApiService {
    constructor(private readonly httpService: HttpService) { }
    async getData(): Promise<any> {
        try {
            const response = await this.httpService.axiosRef.get('/v1/votes');
            const Data = response.data;

            const transformedData = Data.map((item) => ({
                id: item.id,
                imageId: item.image_id,
                userId: item.sub_id,
                createdAt: item.created_at,
                voteValue: item.value,
                country: item.country_code,
                image: {
                    imageId: item.image?.id,
                    imageLink: item.image?.url,
                },
            }));
            return transformedData

        } catch (error) {
            console.error('API Error:', error);
            this.handleApiError(error);
        }
    }



    async getById(id: number): Promise<any> {
        try {
            const response = await this.httpService.axiosRef.get('/v1/votes')
            const Data = response.data;
            const result = Data.find((item: any) => item.id === id);

            if (!result) {
                throw new NotFoundException(`Comment with ID ${id} not found.`);
            }

            return result;
        } catch (error) {
            console.error('API Error:', error);
            this.handleApiError(error);
        }
    }




    private handleApiError(error: any) {
        const status = error?.response?.status;
        const message = error?.response?.data?.message || error.message || 'Unknown error';

        if (status === 401 || status === 403) {
            throw new UnauthorizedException({
                statusCode: status,
                error: 'Unauthorized',
                message: message || 'Invalid or missing API token.',
            });
        }

        throw {
            statusCode: status || 500,
            error: error?.response?.statusText || 'Internal Server Error',
            message,
        };
    }

}
