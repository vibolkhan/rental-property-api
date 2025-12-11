import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { Invoice } from './entities/invoice.entity';
import { ContractsService } from '../contracts/contracts.service';
import { User } from '../users/entities/user.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { NotificationType } from '../notifications/entities/notification.entity';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private invoicesRepository: Repository<Invoice>,
    private contractsService: ContractsService,
    private notificationsService: NotificationsService,
  ) { }

  async create(createInvoiceDto: CreateInvoiceDto, user: User): Promise<Invoice> {
    const contract = await this.contractsService.findOne(createInvoiceDto.contractId);

    // Check if user is the owner of the contract (via Room -> Property -> Owner)
    // Contract has owner relation or we check via room
    if (contract.ownerId !== user.userId) {
      throw new ForbiddenException('You can only create invoices for your own contracts');
    }

    const invoice = this.invoicesRepository.create({
      ...createInvoiceDto,
      contract,
      renter: contract.renter, // Invoice for the renter of the contract
      dueDate: new Date(createInvoiceDto.dueDate),
      periodStart: createInvoiceDto.periodStart ? new Date(createInvoiceDto.periodStart) : undefined,
      periodEnd: createInvoiceDto.periodEnd ? new Date(createInvoiceDto.periodEnd) : undefined,
    });

    const saved = await this.invoicesRepository.save(invoice);

    // Notify Renter
    if (contract.renterId) {
      await this.notificationsService.create({
        userId: contract.renterId,
        type: NotificationType.ALERT,
        message: `New invoice of ${saved.amount} generated for contract ${contract.contractId}`,
      });
    }

    return saved;
  }

  async findAllMy(user: User): Promise<Invoice[]> {
    // If Owner: invoices issued by me (via contract owner)
    // If Renter: invoices assigned to me (renterId)
    if (user.role === 'OWNER') {
      // Complex query or just rely on contract relation relation
      // return this.invoicesRepository.find({ where: { contract: { ownerId: user.userId } } }); // Need relations in find options if not direct column
      // Adding query builder or simpler:
      return this.invoicesRepository.createQueryBuilder('invoice')
        .leftJoinAndSelect('invoice.contract', 'contract')
        .where('contract.ownerId = :userId', { userId: user.userId })
        .getMany();
    } else {
      return this.invoicesRepository.find({ where: { renterId: user.userId }, relations: ['contract'] });
    }
  }

  async findOne(id: number): Promise<Invoice> {
    const invoice = await this.invoicesRepository.findOne({
      where: { invoiceId: id },
      relations: ['contract', 'renter', 'payments'],
    });
    if (!invoice) throw new NotFoundException(`Invoice ${id} not found`);
    return invoice;
  }
  async save(invoice: Invoice): Promise<Invoice> {
    return this.invoicesRepository.save(invoice);
  }
}
