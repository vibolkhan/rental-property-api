import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Room } from '../../rooms/entities/room.entity';

export enum PropertyStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
}

@Entity('properties')
export class Property {
    @PrimaryGeneratedColumn('increment', { name: 'property_id' })
    propertyId: number;

    @Column({ name: 'owner_id' })
    ownerId: number;

    @ManyToOne(() => User, (user) => user.properties, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'owner_id' })
    owner: User;

    @Column()
    name: string;

    @Column({ type: 'text', nullable: true })
    description: string;

    @Column({ name: 'address_line' })
    addressLine: string;

    @Column()
    city: string;

    @Column()
    country: string;

    @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
    latitude: number;

    @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
    longitude: number;

    @Column({
        type: 'enum',
        enum: PropertyStatus,
        default: PropertyStatus.ACTIVE,
    })
    status: PropertyStatus;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @OneToMany(() => Room, (room) => room.property)
    rooms: Room[];
}
