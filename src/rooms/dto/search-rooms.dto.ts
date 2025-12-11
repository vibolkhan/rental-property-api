import { IsEnum, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { RoomAvailabilityStatus } from '../entities/room.entity';

export class SearchRoomsDto {
    @ApiPropertyOptional({ example: 'New York', description: 'City name' })
    @IsOptional()
    @IsString()
    city?: string;

    @ApiPropertyOptional({ example: 500, description: 'Minimum price' })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    minPrice?: number;

    @ApiPropertyOptional({ example: 1500, description: 'Maximum price' })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    maxPrice?: number;

    @ApiPropertyOptional({ enum: RoomAvailabilityStatus, description: 'Availability status' })
    @IsOptional()
    @IsEnum(RoomAvailabilityStatus)
    status?: RoomAvailabilityStatus;
}
