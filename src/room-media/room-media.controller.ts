import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RoomMediaService } from './room-media.service';
import { CreateRoomMediaDto } from './dto/create-room-media.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@ApiTags('Room Media')
@Controller()
export class RoomMediaController {
  constructor(private readonly roomMediaService: RoomMediaService) { }

  @Roles(UserRole.OWNER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Post('rooms/:roomId/media')
  @ApiOperation({ summary: 'Add media to a room' })
  create(
    @Param('roomId') roomId: string,
    @Body() createRoomMediaDto: CreateRoomMediaDto,
    @Request() req
  ) {
    return this.roomMediaService.create(+roomId, createRoomMediaDto, req.user);
  }

  @Get('rooms/:roomId/media')
  @ApiOperation({ summary: 'Get all media for a room' })
  findAllByRoom(@Param('roomId') roomId: string) {
    return this.roomMediaService.findAllByRoom(+roomId);
  }

  @Roles(UserRole.OWNER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiBearerAuth()
  @Delete('room-media/:id')
  @ApiOperation({ summary: 'Delete media' })
  remove(@Param('id') id: string, @Request() req) {
    return this.roomMediaService.remove(+id, req.user);
  }
}
