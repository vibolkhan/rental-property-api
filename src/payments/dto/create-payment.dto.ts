import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaymentMethod } from '../entities/payment.entity';

export class CreatePaymentDto {
    @ApiProperty({ example: 1, description: 'Details ID (Reference to invoice usually)' })
    @IsNotEmpty()
    @IsNumber()
    invoiceId: number;

    @ApiProperty({ example: 600, description: 'Payment amount' })
    @IsNotEmpty()
    @IsNumber()
    amount: number;

    @ApiProperty({ enum: PaymentMethod, example: PaymentMethod.BANK_TRANSFER, description: 'Payment method' })
    @IsNotEmpty()
    @IsEnum(PaymentMethod)
    method: PaymentMethod;

    @ApiPropertyOptional({ example: 'REF-12345', description: 'Payment reference/transaction ID' })
    @IsOptional()
    @IsString()
    reference?: string;
}
