import {
  Injectable,
  Inject,
  HttpException,
  HttpStatus,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';
import * as admin from 'firebase-admin';
import { DecodedIdToken } from 'firebase-admin/auth';
import { isFirebaseError } from '../firebase/firebase.error.checker';

@Injectable()
export class AuthService {
  constructor(
    @Inject('FIREBASE_APP') private readonly firebaseApp: typeof admin,
  ) { }

  async verifyToken(token: string): Promise<DecodedIdToken> {
    if (typeof token !== 'string' || !token.trim()) {
      throw new BadRequestException('Token is required');
    }

    try {
      return await this.firebaseApp.auth().verifyIdToken(token);
    } catch (error: unknown) {
      if (isFirebaseError(error)) {
        throw new UnauthorizedException(
          `Token verification failed: ${error.message ?? 'Unknown error'}`,
        );
      }

      throw new UnauthorizedException('Token verification failed');
    }
  }

  async verifyEmail(email: string) {
    if (typeof email !== 'string' || !email.trim()) {
      throw new BadRequestException('Email is required');
    }

    try {
      const user = await this.firebaseApp.auth().getUserByEmail(email);

      return {
        uid: user.uid,
        email: user.email,
        emailVerified: user.emailVerified,
      };
    } catch (error: unknown) {
      if (isFirebaseError(error) && error.code === 'auth/user-not-found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }

      throw new HttpException(
        isFirebaseError(error)
          ? error.message ?? 'Email verification failed'
          : 'Email verification failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async revokeRefreshTokens(uid: string) {
    if (typeof uid !== 'string' || !uid.trim()) {
      throw new BadRequestException('UID is required');
    }

    try {
      await this.firebaseApp.auth().revokeRefreshTokens(uid);

      return { message: 'Refresh tokens revoked' };
    } catch (error: unknown) {
      if (isFirebaseError(error) && error.code === 'auth/user-not-found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }

      throw new HttpException(
        isFirebaseError(error)
          ? error.message ?? 'Token revocation failed'
          : 'Token revocation failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async createCustomToken(uid: string) {
    if (typeof uid !== 'string' || !uid.trim()) {
      throw new BadRequestException('UID is required');
    }

    try {
      const customToken =
        await this.firebaseApp.auth().createCustomToken(uid);

      return { customToken };
    } catch (error: unknown) {
      if (isFirebaseError(error) && error.code === 'auth/user-not-found') {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }

      throw new HttpException(
        isFirebaseError(error)
          ? error.message ?? 'Custom token creation failed'
          : 'Custom token creation failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}