import { Injectable, Inject, HttpException, HttpStatus, BadRequestException, UnauthorizedException } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class AuthService {
  constructor(@Inject('FIREBASE_APP') private firebaseApp: typeof admin) {}

  async verifyToken(token: string) {
    if (!token) {
      throw new BadRequestException('Token is required');
    }
    try {
      const decodedToken = await this.firebaseApp.auth().verifyIdToken(token);
      return decodedToken;
    } catch (error) {
      throw new UnauthorizedException(`Token verification failed: ${error.message}`);
    }
  }

  async verifyEmail(email: string) {
    if (!email) {
      throw new BadRequestException('Email is required');
    }
    try {
      const user = await this.firebaseApp.auth().getUserByEmail(email);
      return { uid: user.uid, email: user.email, emailVerified: user.emailVerified };
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(`Email verification failed: ${error.message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async revokeRefreshTokens(uid: string) {
    if (!uid) {
      throw new BadRequestException('UID is required');
    }
    try {
      await this.firebaseApp.auth().revokeRefreshTokens(uid);
      return { message: 'Refresh tokens revoked' };
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(`Token revocation failed: ${error.message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async createCustomToken(uid: string) {
    if (!uid) {
      throw new BadRequestException('UID is required');
    }
    try {
      const customToken = await this.firebaseApp.auth().createCustomToken(uid);
      return { customToken };
    } catch (error) {
      if (error.code === 'auth/user-not-found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(`Custom token creation failed: ${error.message}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
