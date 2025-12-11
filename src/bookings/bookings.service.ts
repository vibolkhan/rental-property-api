import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { Booking, BookingStatus } from './entities/booking.entity';
import { RoomsService } from '../rooms/rooms.service';
import { User } from '../users/entities/user.entity';
import { NotificationsService } from '../notifications/notifications.service';
import { NotificationType } from '../notifications/entities/notification.entity';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingsRepository: Repository<Booking>,
    private roomsService: RoomsService,
    private notificationsService: NotificationsService,
  ) { }

  async create(roomId: number, createBookingDto: CreateBookingDto, user: User): Promise<Booking> {
    const room = await this.roomsService.findOne(roomId);

    // Check if room is available (basic check, ideally check overlap)
    // For MVP, just check status
    if (room.availabilityStatus !== 'AVAILABLE') {
      // throw new BadRequestException('Room is not available');
      // Logic to check date overlap is better, but MVP:
    }

    const booking = this.bookingsRepository.create({
      ...createBookingDto,
      room,
      renter: user,
      startDate: new Date(createBookingDto.startDate),
      endDate: new Date(createBookingDto.endDate),
    });

    const savedBooking = await this.bookingsRepository.save(booking);

    // Notify Owner
    // roomsService.findOne loads 'property'. Property has 'ownerId'.
    if (room.property && room.property.ownerId) {
      await this.notificationsService.create({
        userId: room.property.ownerId,
        type: NotificationType.INFO,
        message: `New booking request for room ${room.name} by ${user.fullName}`,
      });
    }

    return savedBooking;
  }

  async findAllMy(user: User): Promise<Booking[]> {
    return this.bookingsRepository.find({
      where: { renterId: user.userId },
      relations: ['room'],
    });
  }

  async findOne(id: number): Promise<Booking> {
    const booking = await this.bookingsRepository.findOne({
      where: { bookingId: id },
      relations: ['room', 'renter'],
    });
    if (!booking) throw new NotFoundException(`Booking ${id} not found`);
    return booking;
  }

  async updateStatus(id: number, status: BookingStatus, user: User) {
    // Logic for owner to confirm? Or renter to cancel?
    const booking = await this.findOne(id);
    // Implementation depends on logic (Owner confirms, Renter cancels)
    // For now simple stub
    booking.status = status;
    if (status === BookingStatus.CONFIRMED) booking.confirmedAt = new Date();
    if (status === BookingStatus.CANCELLED) booking.cancelledAt = new Date();
    return this.bookingsRepository.save(booking);
  }

  async cancel(id: number, user: User): Promise<void> {
    const booking = await this.findOne(id);
    if (booking.renterId !== user.userId) {
      throw new ForbiddenException('You can only cancel your own bookings');
    }
    if (booking.status !== BookingStatus.PENDING) {
      throw new BadRequestException('Can only cancel pending bookings');
    }
    booking.status = BookingStatus.CANCELLED;
    booking.cancelledAt = new Date();
    await this.bookingsRepository.save(booking);
  }
}
