import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Bookings')
@Controller()
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) { }

  @Roles(UserRole.RENTER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Post('rooms/:roomId/bookings')
  @ApiOperation({ summary: 'Create a booking for a room' })
  create(
    @Param('roomId') roomId: string,
    @Body() createBookingDto: CreateBookingDto,
    @Request() req
  ) {
    return this.bookingsService.create(+roomId, createBookingDto, req.user);
  }

  @Roles(UserRole.RENTER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Get('bookings/my')
  @ApiOperation({ summary: 'Get all my bookings' })
  findAllMy(@Request() req) {
    return this.bookingsService.findAllMy(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @Get('bookings/:id')
  @ApiOperation({ summary: 'Get a booking by ID' })
  findOne(@Param('id') id: string) {
    return this.bookingsService.findOne(+id);
  }

  @Roles(UserRole.RENTER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Patch('bookings/:id/cancel')
  @ApiOperation({ summary: 'Cancel a booking' })
  cancel(@Param('id') id: string, @Request() req) {
    return this.bookingsService.cancel(+id, req.user);
  }
}
