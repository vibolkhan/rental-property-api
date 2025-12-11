import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Property } from '../../properties/entities/property.entity';
import { RoomMedia } from '../../room-media/entities/room-media.entity';
import { Booking } from '../../bookings/entities/booking.entity';
import { Contract } from '../../contracts/entities/contract.entity';

export enum RoomAvailabilityStatus {
    AVAILABLE = 'AVAILABLE',
    RESERVED = 'RESERVED',
    OCCUPIED = 'OCCUPIED',
    MAINTENANCE = 'MAINTENANCE',
}

@Entity('rooms')
export class Room {
    @PrimaryGeneratedColumn('increment', { name: 'room_id' })
    roomId: number;

    @Column({ name: 'property_id' })
    propertyId: number;

    @ManyToOne(() => Property, (property) => property.rooms, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'property_id' })
    property: Property;

    @Column()
    name: string;

    @Column()
    floor: number;

    @Column({ name: 'size_sq_m', type: 'decimal' })
    sizeSqM: number;

    @Column({ name: 'rent_price', type: 'decimal' })
    rentPrice: number;

    @Column({ name: 'deposit_amount', type: 'decimal' })
    depositAmount: number;

    @Column({
        type: 'enum',
        enum: RoomAvailabilityStatus,
        default: RoomAvailabilityStatus.AVAILABLE,
    })
    availabilityStatus: RoomAvailabilityStatus;

    @Column({ type: 'json', nullable: true, name: 'utility_info' })
    utilityInfo: any;

    @Column({ name: 'max_occupants' })
    maxOccupants: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @OneToMany(() => RoomMedia, (media) => media.room)
    media: RoomMedia[];
}
