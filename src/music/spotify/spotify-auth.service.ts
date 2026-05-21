import { Injectable } from "@nestjs/common";
import axios from "axios";

@Injectable()
export class SpotifyAuthService {
    private token!: string;
    private expiresAt!: number;

    async getAccessToken() {
        if (this.token && Date.now() < this.expiresAt) {
            return this.token;
        }

        const res = await axios.post(
            "https://accounts.spotify.com/api/token",
            new URLSearchParams({
                grant_type: "client_credentials",
            }),
            {
                headers: {
                    Authorization:
                        "Basic " +
                        Buffer.from(
                            `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
                        ).toString("base64"),
                    "Content-Type": "application/x-www-form-urlencoded",
                },
            }
        );

        this.token = res.data.access_token;
        this.expiresAt = Date.now() + res.data.expires_in * 1000;

        return this.token;
    }
}