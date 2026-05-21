import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Track } from "./tracks/track.entity";
import { TrackController } from "./tracks/track.controller";
import { SpotifyAuthService } from "./spotify/spotify-auth.service";
import { SpotifySyncService } from "./spotify/spotify-sync.service";
import { SyncService } from "./sync/sync.service";
import { SyncScheduler } from "./sync/sync.scheduler";

@Module({
  imports: [TypeOrmModule.forFeature([Track])],
  controllers: [TrackController],
  providers: [
    SpotifyAuthService,
    SpotifySyncService,
    SyncService,
    SyncScheduler,
  ],
})
export class MusicModule {}