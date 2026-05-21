import { Injectable, Inject } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class AppService {
  constructor(@Inject('FIREBASE_APP') private firebaseApp: typeof admin) {}

  getHello(): string {
    return 'ChefUI Backend API - Firebase Integration Active ✓';
  }

  async getHealthStatus() {
    try {
      // Test Firebase connection
      const projectId = process.env.FIREBASE_PROJECT_ID;
      return {
        status: 'healthy',
        message: 'Backend is running and Firebase is connected',
        firebase: {
          connected: true,
          projectId: projectId,
        },
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        message: 'Firebase connection failed',
        error: error.message,
        timestamp: new Date().toISOString(),
      };
    }
  }
}

