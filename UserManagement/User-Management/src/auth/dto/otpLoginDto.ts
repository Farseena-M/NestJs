import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class OtpOnlyLoginDto {

    @IsString()
    @ApiProperty({ description: `The otp of the user` })
    otp: string;
}