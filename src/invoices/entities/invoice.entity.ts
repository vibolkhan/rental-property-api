import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Contract } from '../../contracts/entities/contract.entity';
import { User } from '../../users/entities/user.entity';
import { Payment } from '../../payments/entities/payment.entity';

export enum InvoiceStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
    PARTIALLY_PAID = 'PARTIALLY_PAID',
    OVERDUE = 'OVERDUE',
    CANCELLED = 'CANCELLED',
}

@Entity('invoices')
export class Invoice {
    @PrimaryGeneratedColumn('increment', { name: 'invoice_id' })
    invoiceId: number;

    @Column({ name: 'contract_id' })
    contractId: number;

    @ManyToOne(() => Contract, (contract) => contract.invoices)
    @JoinColumn({ name: 'contract_id' })
    contract: Contract;

    @Column({ name: 'renter_id' })
    renterId: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'renter_id' })
    renter: User;

    @Column({ type: 'decimal' })
    amount: number;

    @Column({ name: 'paid_amount', type: 'decimal', default: 0 })
    paidAmount: number;

    @Column({ name: 'due_date' })
    dueDate: Date;

    @Column({ name: 'period_start', nullable: true })
    periodStart: Date;

    @Column({ name: 'period_end', nullable: true })
    periodEnd: Date;

    @Column({
        type: 'enum',
        enum: InvoiceStatus,
        default: InvoiceStatus.PENDING,
    })
    status: InvoiceStatus;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @Column({ name: 'paid_at', nullable: true })
    paidAt: Date;

    @OneToMany(() => Payment, (payment) => payment.invoice)
    payments: Payment[];
}
