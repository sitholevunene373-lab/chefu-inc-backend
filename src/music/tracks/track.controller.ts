import { Controller, Get } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Track } from "./track.entity";

@Controller("tracks")
export class TrackController {
  constructor(
    @InjectRepository(Track)
    private trackRepo: Repository<Track>
  ) {}

  @Get()
  async getAllTracks() {
    return this.trackRepo.find({
      order: { releaseDate: "DESC" },
    });
  }
}