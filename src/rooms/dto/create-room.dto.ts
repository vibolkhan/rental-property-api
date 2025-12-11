import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoomAvailabilityStatus } from '../entities/room.entity';

export class CreateRoomDto {
    @ApiProperty({ example: 'Room 101', description: 'Name or number of the room' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 1, description: 'Floor number' })
    @IsNotEmpty()
    @IsNumber()
    floor: number;

    @ApiProperty({ example: 30, description: 'Size of the room in square meters' })
    @IsNotEmpty()
    @IsNumber()
    sizeSqM: number;

    @ApiProperty({ example: 500, description: 'Monthly rent price' })
    @IsNotEmpty()
    @IsNumber()
    rentPrice: number;

    @ApiProperty({ example: 1000, description: 'Deposit amount' })
    @IsNotEmpty()
    @IsNumber()
    depositAmount: number;

    @ApiProperty({ example: 2, description: 'Maximum number of occupants' })
    @IsNotEmpty()
    @IsNumber()
    maxOccupants: number;

    @ApiPropertyOptional({ enum: RoomAvailabilityStatus, example: RoomAvailabilityStatus.AVAILABLE, description: 'Availability status' })
    @IsOptional()
    @IsEnum(RoomAvailabilityStatus)
    availabilityStatus?: RoomAvailabilityStatus;

    @ApiPropertyOptional({ example: { wifi: true, ac: true }, description: 'JSON object with utility info' })
    @IsOptional()
    utilityInfo?: any;
}
