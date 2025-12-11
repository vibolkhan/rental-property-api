import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { NotificationType } from '../entities/notification.entity';

export class CreateNotificationDto {
    @ApiProperty({ example: 1, description: 'User ID' })
    @IsNotEmpty()
    @IsNumber()
    userId: number;

    @ApiProperty({ enum: NotificationType, example: NotificationType.INFO, description: 'Type of notification' })
    @IsNotEmpty()
    @IsEnum(NotificationType)
    type: NotificationType;

    @ApiProperty({ example: 'Your booking has been confirmed', description: 'Notification message' })
    @IsNotEmpty()
    @IsString()
    message: string;
}
