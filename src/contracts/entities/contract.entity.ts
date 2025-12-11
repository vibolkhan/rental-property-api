import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Room } from '../../rooms/entities/room.entity';
import { User } from '../../users/entities/user.entity';
import { Invoice } from '../../invoices/entities/invoice.entity';

export enum ContractStatus {
    ACTIVE = 'ACTIVE',
    TERMINATED = 'TERMINATED',
    EXPIRED = 'EXPIRED',
}

@Entity('contracts')
export class Contract {
    @PrimaryGeneratedColumn('increment', { name: 'contract_id' })
    contractId: number;

    @Column({ name: 'room_id' })
    roomId: number;

    @ManyToOne(() => Room)
    @JoinColumn({ name: 'room_id' })
    room: Room;

    @Column({ name: 'owner_id' })
    ownerId: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'owner_id' })
    owner: User;

    @Column({ name: 'renter_id' })
    renterId: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'renter_id' })
    renter: User;

    @Column({ name: 'start_date' })
    startDate: Date;

    @Column({ name: 'end_date', nullable: true })
    endDate: Date;

    @Column({ name: 'rent_amount', type: 'decimal' })
    rentAmount: number;

    @Column({ name: 'billing_cycle' }) // e.g. MONTHLY
    billingCycle: string;

    @Column({ name: 'deposit_amount', type: 'decimal' })
    depositAmount: number;

    @Column({
        type: 'enum',
        enum: ContractStatus,
        default: ContractStatus.ACTIVE,
    })
    status: ContractStatus;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @Column({ name: 'terminated_at', nullable: true })
    terminatedAt: Date;

    @Column({ name: 'contract_notes', nullable: true })
    contractNotes: string;

    @OneToMany(() => Invoice, (invoice) => invoice.contract)
    invoices: Invoice[];
}
