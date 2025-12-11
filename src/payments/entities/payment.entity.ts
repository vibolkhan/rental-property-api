import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Invoice } from '../../invoices/entities/invoice.entity';

export enum PaymentMethod {
    CASH = 'CASH',
    BANK_TRANSFER = 'BANK_TRANSFER',
    CARD = 'CARD',
    OTHER = 'OTHER',
}

@Entity('payments')
export class Payment {
    @PrimaryGeneratedColumn('increment', { name: 'payment_id' })
    paymentId: number;

    @Column({ name: 'invoice_id' })
    invoiceId: number;

    @ManyToOne(() => Invoice, (invoice) => invoice.payments)
    @JoinColumn({ name: 'invoice_id' })
    invoice: Invoice;

    @Column({ type: 'decimal' })
    amount: number;

    @Column({ name: 'payment_date' })
    paymentDate: Date;

    @Column({
        type: 'enum',
        enum: PaymentMethod,
        default: PaymentMethod.BANK_TRANSFER,
    })
    method: PaymentMethod;

    @Column({ nullable: true })
    reference: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}
