import { Test, TestingModule } from '@nestjs/testing';
import { InvoicesService } from './invoices.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Invoice, InvoiceStatus } from './entities/invoice.entity';
import { ContractsService } from '../contracts/contracts.service';
import { NotificationsService } from '../notifications/notifications.service';
import { User, UserRole } from '../users/entities/user.entity';

const mockInvoicesRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
    find: jest.fn(),
    createQueryBuilder: jest.fn(() => ({
        leftJoinAndSelect: jest.fn().mockReturnThis(),
        where: jest.fn().mockReturnThis(),
        getMany: jest.fn().mockResolvedValue([]),
    })),
};

const mockContractsService = {
    findOne: jest.fn(),
};

const mockNotificationsService = {
    create: jest.fn(),
};

describe('InvoicesService', () => {
    let service: InvoicesService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                InvoicesService,
                {
                    provide: getRepositoryToken(Invoice),
                    useValue: mockInvoicesRepository,
                },
                {
                    provide: ContractsService,
                    useValue: mockContractsService,
                },
                {
                    provide: NotificationsService,
                    useValue: mockNotificationsService,
                },
            ],
        }).compile();

        service = module.get<InvoicesService>(InvoicesService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    it('should create an invoice if user is owner', async () => {
        const user = { userId: 1, role: UserRole.OWNER } as User;
        const dto = { contractId: 1, amount: 1000, dueDate: '2023-12-31' };
        const contract = { contractId: 1, ownerId: 1, renterId: 2, renter: { userId: 2 } };

        mockContractsService.findOne.mockResolvedValue(contract);
        mockInvoicesRepository.create.mockReturnValue({ ...dto, contract, renter: contract.renter });
        mockInvoicesRepository.save.mockResolvedValue({ invoiceId: 1, ...dto, contract, renter: contract.renter, amount: 1000 });

        const result = await service.create(dto, user);
        expect(result).toBeDefined();
        expect(mockNotificationsService.create).toHaveBeenCalled();
    });
});
