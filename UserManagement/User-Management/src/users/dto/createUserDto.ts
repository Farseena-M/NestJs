import { IsEnum, IsOptional, IsString, Matches } from "class-validator";
import { Role } from "../models/userSchema";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @IsString({ message: 'Name must be a string' })
    @ApiProperty({ description: `The name of the user`, example: `Sam Waters` })
    readonly name: string;

    @Matches(
        /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
        { message: 'Email must be a valid format with special characters' }
    )
    @ApiProperty({ description: `The email of the user`, example: `sam.waters@example.com` })
    readonly email: string;

    @IsString({ message: 'Password must be a string' })
    @Matches(
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
        {
            message:
                'Password must be at least 8 characters and include a letter, number, and special character.',
        }
    )
    @ApiProperty({ description: `Hashed user password`, example: `Admin123!` })
    password: string;

    @IsOptional()
    @IsEnum(Role, { message: 'Role must be either admin or superAdmin' })
    @ApiProperty({ description: `The role of the user`, example: `superAdmin` })
    readonly role?: Role;
}