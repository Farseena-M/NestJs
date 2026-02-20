import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginUserDto } from './dto/loginDto';
import { User, UserDocument } from 'src/users/models/userSchema';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { OtpOnlyLoginDto } from './dto/otpLoginDto';
import { TokenService } from './utils/token.service';

@Controller('users')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly tokenService: TokenService) { }
  @Post('login')
  @ApiOperation({ summary: 'User login' })
  @ApiResponse({ description: 'Returns JWT token' })
  async login(@Body() body: LoginUserDto) {
    const user = await this.authService.validateUser(body.email, body.password) as UserDocument;
    const payload = { _id: String(user._id), email: user.email, role: user.role }
    const accessToken = this.tokenService.generateAccessToken(payload);
    const refreshToken = this.tokenService.generateRefreshToken(payload);

    return {
      message: '✅ Login success',
      accessToken,
      refreshToken
    };
  }


  @Post('otp-login')
  @ApiOperation({ summary: 'Otp login' })
  @ApiResponse({ description: 'Returns JWT token' })
  async otpLogin(@Body() body: OtpOnlyLoginDto) {
    try {
      const user = await this.authService.verifyOtpOnly(body.otp);
      const payload = { _id: String(user._id), email: user.email, role: user.role };
      const accessToken = this.tokenService.generateAccessToken(payload);
      const refreshToken = this.tokenService.generateRefreshToken(payload);
      return {
        message: '✅ Login successful',
        accessToken,
        refreshToken
      };
    } catch (error) {
      console.error(error);
      throw new UnauthorizedException('❌ Invalid or expired OTP');
    }
  }





  @Post('mailotp-login')
  @ApiOperation({ summary: 'Otp login' })
  @ApiResponse({ description: 'Returns JWT token' })
  async MailotpLogin(@Body() body: OtpOnlyLoginDto) {
    const user = await this.authService.loginWithOtp(body);
    const payload = { _id: String((user as any)._id), email: user.email, role: user.role };
    const accessToken = this.tokenService.generateAccessToken(payload);
    const refreshToken = this.tokenService.generateRefreshToken(payload);
    return {
      message: '✅ Login successful',
      accessToken,
      refreshToken
    };
  } catch(error) {
    console.error(error);
    return {
      message: '❌ Login failed',
      error: error.message,
    };
  }
}

