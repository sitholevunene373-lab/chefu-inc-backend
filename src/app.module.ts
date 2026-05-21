import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FirebaseModule } from './firebase/firebase.module';
import { AuthModule } from './auth/auth.module';
import { CoursesModule } from './courses/courses.module';
import { MusicModule } from "./music/music.module";
import { DatabaseModule } from "./common/database/database.module";

@Module({
  imports: [FirebaseModule, AuthModule, CoursesModule,DatabaseModule,MusicModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
