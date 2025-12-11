import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Property } from '../../properties/entities/property.entity';
import { Booking } from '../../bookings/entities/booking.entity';

export enum UserRole {
    OWNER = 'OWNER',
    RENTER = 'RENTER',
    ADMIN = 'ADMIN',
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn('increment', { name: 'user_id', type: 'bigint' })
    userId: number;

    @Column({ name: 'full_name' })
    fullName: string;

    @Column({ unique: true })
    email: string;

    @Column({ nullable: true })
    phone: string;

    @Column({ name: 'password_hash', select: false })
    passwordHash: string;

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.RENTER,
    })
    role: UserRole;

    @Column({ name: 'telegram_chat_id', nullable: true })
    telegramChatId: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @OneToMany(() => Property, (property) => property.owner)
    properties: Property[];

    @OneToMany(() => Booking, (booking) => booking.renter)
    bookings: Booking[];
}
