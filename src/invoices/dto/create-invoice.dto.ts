import { IsDateString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateInvoiceDto {
    @ApiProperty({ example: 1, description: 'ID of the contract' })
    @IsNotEmpty()
    @IsNumber()
    contractId: number;

    @ApiProperty({ example: 600, description: 'Amount due' })
    @IsNotEmpty()
    @IsNumber()
    amount: number;

    @ApiProperty({ example: '2026-02-01', description: 'Due date' })
    @IsNotEmpty()
    @IsDateString()
    dueDate: string;

    @ApiPropertyOptional({ example: '2026-01-01', description: 'Period start date' })
    @IsOptional()
    @IsDateString()
    periodStart?: string;

    @ApiPropertyOptional({ example: '2026-01-31', description: 'Period end date' })
    @IsOptional()
    @IsDateString()
    periodEnd?: string;
}
