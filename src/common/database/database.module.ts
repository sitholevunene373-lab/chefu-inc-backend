import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Track } from "../../music/tracks/track.entity";
import * as dotenv from "dotenv";

dotenv.config();
@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: "postgres",
            url: process.env.DATABASE_URL,
            entities: [Track],
            synchronize: true,
        })
    ],
})
export class DatabaseModule { }