import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from '../entities/user.entity';

export class CreateUserDto {
    @ApiProperty({ example: 'John Doe', description: 'The full name of the user' })
    @IsNotEmpty()
    @IsString()
    fullName: string;

    @ApiProperty({ example: 'john@example.com', description: 'The email address of the user' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'password123', description: 'The password (min 6 characters)' })
    @IsNotEmpty()
    @MinLength(6)
    password: string;

    @ApiProperty({ enum: UserRole, example: UserRole.RENTER, description: 'The role of the user' })
    @IsEnum(UserRole)
    role: UserRole;

    @ApiPropertyOptional({ example: '+1234567890', description: 'The phone number of the user' })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiPropertyOptional({ example: '12345678', description: 'The Telegram chat ID' })
    @IsOptional()
    @IsString()
    telegramChatId?: string;
}
