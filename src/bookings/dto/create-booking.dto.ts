import { IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBookingDto {
    @ApiProperty({ example: '2026-02-01', description: 'Start date of the booking' })
    @IsNotEmpty()
    @IsDateString()
    startDate: string;

    @ApiProperty({ example: '2026-02-10', description: 'End date of the booking' })
    @IsNotEmpty()
    @IsDateString()
    endDate: string;

    @ApiPropertyOptional({ example: 'Late check-in', description: 'Additional notes' })
    @IsOptional()
    @IsString()
    notes?: string;
}
