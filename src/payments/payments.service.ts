import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { Payment } from './entities/payment.entity';
import { InvoicesService } from '../invoices/invoices.service';
import { User } from '../users/entities/user.entity';
import { InvoiceStatus } from '../invoices/entities/invoice.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { NotificationType } from '../notifications/entities/notification.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentsRepository: Repository<Payment>,
    private invoicesService: InvoicesService,
    private notificationsService: NotificationsService,
  ) { }

  async create(createPaymentDto: CreatePaymentDto, user: User): Promise<Payment> {
    const invoice = await this.invoicesService.findOne(createPaymentDto.invoiceId);

    // Check if user is the renter of the invoice (or owner recording manual payment?)
    // Assuming Renter pays via API or Owner records payment
    if (user.role === 'RENTER' && invoice.renterId !== user.userId) {
      throw new ForbiddenException('You can only pay your own invoices');
    }
    // If Owner, they should own the contract
    if (user.role === 'OWNER' && invoice.contract.ownerId !== user.userId) {
      throw new ForbiddenException('You can only record payments for your own invoices');
    }

    const payment = this.paymentsRepository.create({
      ...createPaymentDto,
      invoice,
      paymentDate: new Date(),
    });

    const savedPayment = await this.paymentsRepository.save(payment);

    // Update invoice paid amount and status
    invoice.paidAmount = Number(invoice.paidAmount) + Number(createPaymentDto.amount); // Ensure number addition
    if (invoice.paidAmount >= invoice.amount) {
      invoice.status = InvoiceStatus.PAID;
      invoice.paidAt = new Date();
    } else {
      invoice.status = InvoiceStatus.PARTIALLY_PAID;
    }

    await this.invoicesService.save(invoice);

    // Notify Owner of payment
    if (invoice.contract && invoice.contract.ownerId) {
      await this.notificationsService.create({
        userId: invoice.contract.ownerId,
        type: NotificationType.INFO,
        message: `Payment of ${createPaymentDto.amount} received for invoice ${invoice.invoiceId}`,
      });
    }

    return savedPayment;
  }

  async findAllMy(user: User): Promise<Payment[]> {
    // Find payments related to invoices related to me
    // Complex query needed
    const qb = this.paymentsRepository.createQueryBuilder('payment');
    qb.leftJoinAndSelect('payment.invoice', 'invoice');
    qb.leftJoinAndSelect('invoice.contract', 'contract');

    if (user.role === 'OWNER') {
      qb.where('contract.ownerId = :userId', { userId: user.userId });
    } else {
      qb.where('invoice.renterId = :userId', { userId: user.userId });
    }

    return qb.getMany();
  }

  async findOne(id: number): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({
      where: { paymentId: id },
      relations: ['invoice'],
    });
    if (!payment) throw new NotFoundException(`Payment ${id} not found`);
    return payment;
  }
}
