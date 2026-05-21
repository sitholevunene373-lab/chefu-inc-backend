import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Track } from "../../music/tracks/track.entity";

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: "postgres",
            url: "postgresql://neondb_owner:npg_QTHGrX50wRPv@ep-young-wildflower-ab94jfnw.eu-west-2.aws.neon.tech/neondb?sslmode=require&uselibpqcompat=true",
            entities: [Track],
            synchronize: true,
        })
    ],
})
export class DatabaseModule { }