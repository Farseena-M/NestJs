import { Body, Controller, Delete, Get, Param, Patch, Post, Req } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/createCustomerDto';
import { UpdateCustomerDto } from './dto/updateCustomerDto';
import { instanceToPlain, plainToInstance } from 'class-transformer';
import { Customer, CustomerDocument } from './models/customerSchema';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) { }
  @Post()
  @ApiOperation({ summary: `customer Creation` })
  @ApiCreatedResponse({ description: `The customer has been successfully created.`, type: Customer })
  @ApiBadRequestResponse({ description: `customer cannot register.Try again!` })
  async Create(@Req() req, @Body() body: CreateCustomerDto) {
    try {
      const customerDocument = await this.customerService.Create(body) as CustomerDocument;
      const customerObject = customerDocument.toObject();

      customerObject._id = customerObject._id.toString();
      customerObject.userId = customerObject.userId.toString();

      const customer = plainToInstance(Customer, customerObject);
      const plainCustomer = instanceToPlain(customer);

      return {
        message: '✅ customer created successfully',
        data: plainCustomer
      };
    } catch (error) {
      console.log(error);
      return {
        message: '❌ customer creation failed'
      };
    }
  }



  @Get()
  @ApiOperation({ summary: `get all customers` })
  @ApiCreatedResponse({ description: `customers fetched successfully.` })
  @ApiBadRequestResponse({ description: `customers fetching failed.Try again!` })
  async getAllCustomers() {
    try {
      const users = await this.customerService.getAllCustomers();
      return {
        message: '✅ customers fetched successfully',
        data: users,
      };
    } catch (error) {
      console.log(error);
      return {
        message: '❌ customers fetching failed',
      };
    }
  }




  @Get('with-users')
  @ApiOperation({ summary: `Customers with user info` })
  @ApiCreatedResponse({ description: `Customers with user info fetched.` })
  @ApiBadRequestResponse({ description: `customers Fetching failed.Try again!` })
  async getCustomersWithUsers() {
    try {
      const result = await this.customerService.getCustomersWithUsers();
      console.log(result);

      return {
        message: '✅ Customers with user info fetched',
        data: result
      };
    } catch (error) {
      console.error(error);
      return {
        message: '❌customers Fetching failed',
      };
    }
  }



  @Get(':id')
  @ApiOperation({ summary: `Get customer by id` })
  @ApiCreatedResponse({ description: `customer fetched successfully.` })
  @ApiBadRequestResponse({ description: ` Failed to fetch customer.Try again!` })
  async getUserById(@Param('id') id: string) {
    try {
      const user = await this.customerService.getCustomerById(id);
      if (!user) {
        return { message: '❌ customer not found' };
      }
      return { message: '✅ customer fetched successfully', data: user };
    } catch (error) {
      console.log(error);
      return { message: '❌ Failed to fetch customer' };
    }
  }



  @Patch(':id')
  @ApiOperation({ summary: `Update the customer` })
  @ApiCreatedResponse({ description: `customer updated successfully.` })
  @ApiBadRequestResponse({ description: `customer update failed.Try again!` })
  async updateUser(@Param('id') id: string, @Body() body: UpdateCustomerDto) {
    try {
      const user = await this.customerService.updateCustomer(id, body);
      return { message: '✅ customer updated successfully', data: user };
    } catch (error) {
      console.log(error);
      return { message: '❌ customer update failed' };
    }
  }



  @Delete(':id')
  @ApiOperation({ summary: `Delete the customer` })
  @ApiCreatedResponse({ description: `customer deleted successfully.` })
  @ApiBadRequestResponse({ description: `customer deletion failed.Try again!` })
  async deleteUser(@Param('id') id: string) {
    try {
      const result = await this.customerService.deleteCustomer(id);
      return { message: '✅ customer deleted successfully', data: result };
    } catch (error) {
      console.log(error);
      return { message: '❌ customer deletion failed' };
    }
  }

}
