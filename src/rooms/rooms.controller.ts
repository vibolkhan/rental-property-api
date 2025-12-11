import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { SearchRoomsDto } from './dto/search-rooms.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Rooms')
@Controller() // We will use specific routes in decorators
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) { }

  @Roles(UserRole.OWNER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Post('properties/:propertyId/rooms')
  @ApiOperation({ summary: 'Create a room for a property' })
  create(
    @Param('propertyId') propertyId: string,
    @Body() createRoomDto: CreateRoomDto,
    @Request() req
  ) {
    return this.roomsService.create(+propertyId, createRoomDto, req.user);
  }

  @Get('properties/:propertyId/rooms')
  @ApiOperation({ summary: 'Get all rooms by property ID' })
  findAllByProperty(@Param('propertyId') propertyId: string) {
    return this.roomsService.findAllByProperty(+propertyId);
  }

  @Get('rooms/search')
  @ApiOperation({ summary: 'Search rooms' })
  search(@Query() query: SearchRoomsDto) {
    return this.roomsService.search(query);
  }

  @Get('rooms/:id')
  @ApiOperation({ summary: 'Get a room by ID' })
  findOne(@Param('id') id: string) {
    return this.roomsService.findOne(+id);
  }

  @Roles(UserRole.OWNER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Patch('rooms/:id')
  @ApiOperation({ summary: 'Update a room' })
  update(@Param('id') id: string, @Body() updateRoomDto: UpdateRoomDto, @Request() req) {
    return this.roomsService.update(+id, updateRoomDto, req.user);
  }

  @Roles(UserRole.OWNER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Delete('rooms/:id')
  @ApiOperation({ summary: 'Delete a room' })
  remove(@Param('id') id: string, @Request() req) {
    return this.roomsService.remove(+id, req.user);
  }
}
