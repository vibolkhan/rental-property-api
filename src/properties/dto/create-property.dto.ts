import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PropertyStatus } from '../entities/property.entity';

export class CreatePropertyDto {
    @ApiProperty({ example: 'Sunset Apartments', description: 'Name of the property' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiPropertyOptional({ example: 'A beautiful place to stay', description: 'Description of the property' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty({ example: '123 Main St', description: 'Address line' })
    @IsNotEmpty()
    @IsString()
    addressLine: string;

    @ApiProperty({ example: 'New York', description: 'City' })
    @IsNotEmpty()
    @IsString()
    city: string;

    @ApiProperty({ example: 'USA', description: 'Country' })
    @IsNotEmpty()
    @IsString()
    country: string;

    @ApiPropertyOptional({ example: 40.7128, description: 'Latitude' })
    @IsOptional()
    @IsNumber()
    latitude?: number;

    @ApiPropertyOptional({ example: -74.0060, description: 'Longitude' })
    @IsOptional()
    @IsNumber()
    longitude?: number;

    @ApiPropertyOptional({ enum: PropertyStatus, example: PropertyStatus.ACTIVE, description: 'Status of the property' })
    @IsOptional()
    @IsEnum(PropertyStatus)
    status?: PropertyStatus;
}
