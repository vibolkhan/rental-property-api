import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Room } from '../../rooms/entities/room.entity';

export enum MediaType {
    PHOTO = 'PHOTO',
    VIDEO = 'VIDEO',
    MODEL_3D = 'MODEL_3D',
}

@Entity('room_media')
export class RoomMedia {
    @PrimaryGeneratedColumn('increment', { name: 'media_id' })
    mediaId: number;

    @Column({ name: 'room_id' })
    roomId: number;

    @ManyToOne(() => Room, (room) => room.media, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'room_id' })
    room: Room;

    @Column({
        type: 'enum',
        enum: MediaType,
        default: MediaType.PHOTO,
    })
    mediaType: MediaType;

    @Column()
    url: string;

    @Column({ name: 'thumbnail_url', nullable: true })
    thumbnailUrl: string;

    @Column({ name: 'is_primary', default: false })
    isPrimary: boolean;

    @Column({ name: 'sort_order', default: 0 })
    sortOrder: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}
