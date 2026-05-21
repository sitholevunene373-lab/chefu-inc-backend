import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Track {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title!: string;

    @Column()
    spotifyUrl!: string;

    @Column()
    artist!: string;

    @Column({ nullable: true })
    image?: string;

    @Column({ nullable: true })
    releaseDate?: string;

    @Column({ unique: true })
    spotifyId!: string;
}