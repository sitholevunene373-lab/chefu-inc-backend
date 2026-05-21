import { Injectable } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { SyncService } from "./sync.service";

@Injectable()
export class SyncScheduler {
  constructor(private syncService: SyncService) {}

  // every 6 hours
  @Cron("0 */6 * * *")
  async handleCron() {
    await this.syncService.syncSpotify();
    console.log("Spotify sync executed");
  }
}