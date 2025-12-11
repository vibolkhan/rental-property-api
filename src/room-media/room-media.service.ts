import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRoomMediaDto } from './dto/create-room-media.dto';
import { UpdateRoomMediaDto } from './dto/update-room-media.dto';
import { RoomMedia } from './entities/room-media.entity';
import { RoomsService } from '../rooms/rooms.service';
import { User } from '../users/entities/user.entity';

@Injectable()
export class RoomMediaService {
  constructor(
    @InjectRepository(RoomMedia)
    private mediaRepository: Repository<RoomMedia>,
    private roomsService: RoomsService,
  ) { }

  async create(roomId: number, createRoomMediaDto: CreateRoomMediaDto, user: User) {
    const room = await this.roomsService.findOne(roomId);
    if (room.property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only add media to your own rooms');
    }

    // Logic to handle "isPrimary" - if true, unset others?
    // Leaving simple for now or implement unsetting others.

    const media = this.mediaRepository.create({
      ...createRoomMediaDto,
      room,
    });
    return this.mediaRepository.save(media);
  }

  async findAllByRoom(roomId: number) {
    return this.mediaRepository.find({
      where: { roomId },
      order: { sortOrder: 'ASC' },
    });
  }

  async findOne(id: number) {
    const media = await this.mediaRepository.findOne({
      where: { mediaId: id },
      relations: ['room', 'room.property'],
    });
    if (!media) throw new NotFoundException(`Media ${id} not found`);
    return media;
  }

  async remove(id: number, user: User) {
    const media = await this.findOne(id);
    if (media.room.property.ownerId !== user.userId) {
      throw new ForbiddenException('You can only manage your own media');
    }
    await this.mediaRepository.remove(media);
  }
}
