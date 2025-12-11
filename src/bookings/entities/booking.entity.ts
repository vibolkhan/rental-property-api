import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Room } from '../../rooms/entities/room.entity';
import { User } from '../../users/entities/user.entity';

export enum BookingStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    CANCELLED = 'CANCELLED',
    EXPIRED = 'EXPIRED',
}

@Entity('bookings')
export class Booking {
    @PrimaryGeneratedColumn('increment', { name: 'booking_id' })
    bookingId: number;

    @Column({ name: 'room_id' })
    roomId: number;

    @ManyToOne(() => Room, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'room_id' })
    room: Room;

    @Column({ name: 'renter_id' })
    renterId: number;

    @ManyToOne(() => User, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'renter_id' })
    renter: User;

    @Column({ name: 'start_date' })
    startDate: Date;

    @Column({ name: 'end_date' })
    endDate: Date;

    @Column({
        type: 'enum',
        enum: BookingStatus,
        default: BookingStatus.PENDING,
    })
    status: BookingStatus;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @Column({ name: 'confirmed_at', nullable: true })
    confirmedAt: Date;

    @Column({ name: 'cancelled_at', nullable: true })
    cancelledAt: Date;

    @Column({ nullable: true })
    notes: string;
}
