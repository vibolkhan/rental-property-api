import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContractStatus } from '../entities/contract.entity';

export class CreateContractDto {
    @ApiProperty({ example: '2026-01-01', description: 'Start date' })
    @IsNotEmpty()
    @IsDateString()
    startDate: string;

    @ApiPropertyOptional({ example: '2026-12-31', description: 'End date' })
    @IsOptional()
    @IsDateString()
    endDate?: string;

    @ApiProperty({ example: 600, description: 'Rent amount' })
    @IsNotEmpty()
    @IsNumber()
    rentAmount: number;

    @ApiProperty({ example: 'Monthly', description: 'Billing cycle (Monthly, Yearly, etc.)' })
    @IsNotEmpty()
    @IsString()
    billingCycle: string;

    @ApiProperty({ example: 1200, description: 'Deposit amount' })
    @IsNotEmpty()
    @IsNumber()
    depositAmount: number;

    @ApiPropertyOptional({ enum: ContractStatus, example: ContractStatus.ACTIVE, description: 'Contract status' })
    @IsOptional()
    @IsEnum(ContractStatus)
    status?: ContractStatus;

    @ApiPropertyOptional({ example: 'Standard contract', description: 'Additional notes' })
    @IsOptional()
    @IsString()
    contractNotes?: string;

    // Need renterId too? Owner creates contract for renter.
    @ApiProperty({ example: 5, description: 'ID of the renter' })
    @IsNotEmpty()
    @IsNumber()
    renterId: number;
}
