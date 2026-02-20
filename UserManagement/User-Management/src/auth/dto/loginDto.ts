import { ApiProperty } from '@nestjs/swagger';
import { IsString, Matches } from 'class-validator';

export class LoginUserDto {
  @Matches(
    /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
    { message: 'Email must be a valid format with special characters' }
  )
  @ApiProperty({ description: `The email of the user`, example: `tina.moore@example.com` })
  readonly email: string;

  @IsString({ message: 'Password must be a string' })
  @Matches(
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/,
    {
      message:
        'Password must be at least 8 characters and include a letter, number, and special character.',
    }
  )
  @ApiProperty({ description: `Hashed user password`, example: `TinaM@2025` })
  password: string;
}
