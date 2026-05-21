import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Track } from "../tracks/track.entity";
import { SpotifySyncService } from "../spotify/spotify-sync.service";

@Injectable()
export class SyncService {
  constructor(
    private spotify: SpotifySyncService,
    @InjectRepository(Track)
    private trackRepo: Repository<Track>
  ) {}

  async syncSpotify() {
    const items = await this.spotify.fetchArtistReleases();

    for (const item of items) {
      const exists = await this.trackRepo.findOne({
        where: { spotifyId: item.id },
      });

      const data = {
        title: item.name,
        spotifyUrl: item.external_urls.spotify,
        image: item.images?.[0]?.url,
        releaseDate: item.release_date,
        spotifyId: item.id,
      };

      if (exists) {
        await this.trackRepo.update(exists.id, data);
      } else {
        await this.trackRepo.save(data);
      }
    }

    return {
      message: "Spotify sync completed",
      count: items.length,
    };
  }
}