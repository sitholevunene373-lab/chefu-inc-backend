import { Module } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { initializeFirebase } from '../config/firebase.config';

@Module({
  providers: [
    {
      provide: 'FIREBASE_APP',
      useFactory: () => {
        initializeFirebase();
        return admin;
      },
    },
  ],
  exports: ['FIREBASE_APP'],
})
export class FirebaseModule {}
