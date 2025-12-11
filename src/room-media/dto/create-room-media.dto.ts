import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MediaType } from '../entities/room-media.entity';

export class CreateRoomMediaDto {
    @ApiProperty({ enum: MediaType, example: MediaType.PHOTO, description: 'Type of media' })
    @IsNotEmpty()
    @IsEnum(MediaType)
    mediaType: MediaType;

    @ApiProperty({ example: 'https://example.com/image.jpg', description: 'URL of the media' })
    @IsNotEmpty()
    @IsString()
    url: string;

    @ApiPropertyOptional({ example: 'https://example.com/thumb.jpg', description: 'Thumbnail URL' })
    @IsOptional()
    @IsString()
    thumbnailUrl?: string;

    @ApiPropertyOptional({ example: true, description: 'Is this the primary image?' })
    @IsOptional()
    @IsBoolean()
    isPrimary?: boolean;

    @ApiPropertyOptional({ example: 1, description: 'Sort order' })
    @IsOptional()
    @IsNumber()
    sortOrder?: number;
}
