import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { PropertiesService } from './properties/properties.service';
import { RoomsService } from './rooms/rooms.service';
import { BookingsService } from './bookings/bookings.service';
import { ContractsService } from './contracts/contracts.service';
import { InvoicesService } from './invoices/invoices.service';
import { PaymentsService } from './payments/payments.service';
import { UserRole } from './users/entities/user.entity';
import { PropertyStatus } from './properties/entities/property.entity';
import { RoomAvailabilityStatus } from './rooms/entities/room.entity';
import { PaymentMethod } from './payments/entities/payment.entity';

async function bootstrap() {
    const app = await NestFactory.createApplicationContext(AppModule);

    const usersService = app.get(UsersService);
    const propertiesService = app.get(PropertiesService);
    const roomsService = app.get(RoomsService);
    const bookingsService = app.get(BookingsService);
    const contractsService = app.get(ContractsService);
    const invoicesService = app.get(InvoicesService);
    const paymentsService = app.get(PaymentsService);

    console.log('Seeding data...');

    try {
        // 1. Create Users
        console.log('Creating Users...');
        const admin = await usersService.create({
            email: 'admin@example.com',
            password: 'password123',
            fullName: 'System Admin',
            role: UserRole.ADMIN,
            phone: '000-000-0000',
        });
        console.log(`Admin created: ${admin.userId}`);

        const owner = await usersService.create({
            email: 'owner@seed.com',
            password: 'password123',
            fullName: 'Seed Owner',
            role: UserRole.OWNER,
            phone: '111-111-1111',
        });
        console.log(`Owner created: ${owner.userId}`);

        const renter = await usersService.create({
            email: 'renter@seed.com',
            password: 'password123',
            fullName: 'Seed Renter',
            role: UserRole.RENTER,
            phone: '222-222-2222',
        });
        console.log(`Renter created: ${renter.userId}`);

        // 2. Create Property
        console.log('Creating Property...');
        const property = await propertiesService.create(
            {
                name: 'Seed Paradise Villa',
                description: 'A beautiful place for testing.',
                addressLine: '123 Seed Street',
                city: 'Seed City',
                country: 'Seedland',
                status: PropertyStatus.ACTIVE,
            },
            owner,
        );
        console.log(`Property created: ${property.propertyId}`);

        // 3. Create Room
        console.log('Creating Room...');
        const room = await roomsService.create(
            property.propertyId,
            {
                name: 'Master Seed Suite',
                floor: 1,
                sizeSqM: 50,
                rentPrice: 1000,
                depositAmount: 500,
                availabilityStatus: RoomAvailabilityStatus.AVAILABLE,
                maxOccupants: 2,
            },
            owner,
        );
        console.log(`Room created: ${room.roomId}`);

        // 4. Create Booking
        console.log('Creating Booking...');
        const booking = await bookingsService.create(
            room.roomId,
            {
                startDate: '2025-01-01', // or new Date('2025-01-01')
                endDate: '2025-12-31',
            },
            renter,
        );
        console.log(`Booking created: ${booking.bookingId}`);

        // 5. Create Contract
        console.log('Creating Contract...');
        const contract = await contractsService.create(
            room.roomId,
            {
                renterId: renter.userId,
                rentAmount: 1000,
                billingCycle: 'MONTHLY',
                depositAmount: 500,
                startDate: '2025-01-01',
                endDate: '2025-12-31',
                contractNotes: 'Standard seed terms.',
            },
            owner,
        );
        console.log(`Contract created: ${contract.contractId}`);

        // 6. Create Invoice + Payment
        console.log('Creating Invoice...');
        try {
            const invoice = await invoicesService.create(
                {
                    contractId: contract.contractId,
                    amount: 1000,
                    dueDate: '2025-01-05',
                    periodStart: '2025-01-01',
                    periodEnd: '2025-01-31',
                },
                owner,
            );
            console.log(`Invoice created: ${invoice.invoiceId}`);

            console.log('Creating Payment...');
            const payment = await paymentsService.create(
                {
                    invoiceId: invoice.invoiceId,
                    amount: 1000,
                    method: PaymentMethod.BANK_TRANSFER,
                    reference: 'SEED-PAY-001',
                },
                renter,
            );
            console.log(`Payment created: ${payment.paymentId}`);
        } catch (invError) {
            console.error(
                'Invoice/Payment creation failed. Possibly due to validation or existing invoice constraints.',
                invError,
            );
        }

        console.log('Seeding completed successfully!');
        await app.close();
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        await app.close();
        process.exit(1);
    }
}

bootstrap();
