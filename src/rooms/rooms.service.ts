import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { SearchRoomsDto } from './dto/search-rooms.dto';
import { Room } from './entities/room.entity';
import { PropertiesService } from '../properties/properties.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private roomsRepository: Repository<Room>,
    private propertiesService: PropertiesService,
  ) { }

  async search(query: SearchRoomsDto): Promise<Room[]> {
    const qb = this.roomsRepository.createQueryBuilder('room');
    qb.leftJoinAndSelect('room.property', 'property');
    qb.leftJoinAndSelect('room.media', 'media');

    if (query.city) {
      qb.andWhere('property.city ILIKE :city', { city: `%${query.city}%` });
    }
    if (query.minPrice) {
      qb.andWhere('room.rentPrice >= :minPrice', { minPrice: query.minPrice });
    }
    if (query.maxPrice) {
      qb.andWhere('room.rentPrice <= :maxPrice', { maxPrice: query.maxPrice });
    }
    if (query.status) {
      qb.andWhere('room.availabilityStatus = :status', { status: query.status });
    }

    return qb.getMany();
  }

  async create(propertyId: number, createRoomDto: CreateRoomDto, user: User): Promise<Room> {
    const property = await this.propertiesService.findOne(propertyId);
    if (property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only add rooms to your own properties');
    }

    const room = this.roomsRepository.create({
      ...createRoomDto,
      property,
    });
    return this.roomsRepository.save(room);
  }

  async findAllByProperty(propertyId: number): Promise<Room[]> {
    return this.roomsRepository.find({
      where: { propertyId },
      relations: ['media'],
    });
  }

  async findOne(id: number): Promise<Room> {
    const room = await this.roomsRepository.findOne({
      where: { roomId: id },
      relations: ['property', 'media'],
    });
    if (!room) {
      throw new NotFoundException(`Room with ID ${id} not found`);
    }
    return room;
  }

  async update(id: number, updateRoomDto: UpdateRoomDto, user: User): Promise<Room> {
    const room = await this.findOne(id);
    if (room.property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only update your own rooms');
    }
    Object.assign(room, updateRoomDto);
    return this.roomsRepository.save(room);
  }

  async remove(id: number, user: User): Promise<void> {
    const room = await this.findOne(id);
    if (room.property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only delete your own rooms');
    }
    await this.roomsRepository.remove(room);
  }
}
