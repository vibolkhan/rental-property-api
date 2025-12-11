import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoomMediaService } from './room-media.service';
import { RoomMediaController } from './room-media.controller';
import { RoomMedia } from './entities/room-media.entity';
import { RoomsModule } from '../rooms/rooms.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([RoomMedia]),
    RoomsModule, // To check room ownership
  ],
  controllers: [RoomMediaController],
  providers: [RoomMediaService],
})
export class RoomMediaModule { }
