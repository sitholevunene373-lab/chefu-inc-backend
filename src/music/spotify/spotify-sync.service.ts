import { Injectable } from "@nestjs/common";
import axios from "axios";
import { SpotifyAuthService } from "./spotify-auth.service";

@Injectable()
export class SpotifySyncService {
  constructor(private auth: SpotifyAuthService) {}

  async fetchArtistReleases() {
    const token = await this.auth.getAccessToken();
    const artistId = process.env.SPOTIFY_ARTIST_ID;

    const res = await axios.get(
      `https://api.spotify.com/v1/artists/${artistId}/albums`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          include_groups: "album,single,appears_on",
          limit: 50,
        },
      }
    );

    return res.data.items;
  }
}