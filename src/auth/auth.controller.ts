import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { FirebaseAuthGuard } from './firebase-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('verify-token')
  async verifyToken(@Body('token') token: string) {
    const decoded = await this.authService.verifyToken(token);
    return {
      success: true,
      user: {
        uid: decoded.uid,
        email: decoded.email,
        emailVerified: decoded.email_verified,
      },
    };
  }

  @Post('verify-email')
  async verifyEmail(@Body('email') email: string) {
    const user = await this.authService.verifyEmail(email);
    return { success: true, user };
  }

  @Post('revoke-tokens')
  async revokeTokens(@Body('uid') uid: string) {
    const result = await this.authService.revokeRefreshTokens(uid);
    return { success: true, data: result };
  }

  @Post('create-custom-token')
  async createCustomToken(@Body('uid') uid: string) {
    const result = await this.authService.createCustomToken(uid);
    return { success: true, data: result };
  }

  @Get('me')
  @UseGuards(FirebaseAuthGuard)
  async getCurrentUser(@Request() req) {
    return {
      success: true,
      user: req.user,
    };
  }
}
