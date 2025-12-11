import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { Notification } from './entities/notification.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectRepository(Notification)
    private notificationsRepository: Repository<Notification>,
    private usersService: UsersService,
  ) { }

  async create(createNotificationDto: CreateNotificationDto) {
    const notification = this.notificationsRepository.create(createNotificationDto);
    const saved = await this.notificationsRepository.save(notification);

    // Stub for Telegram Sending
    await this.sendTelegramNotification(createNotificationDto.userId, createNotificationDto.message);

    return saved;
  }

  async sendTelegramNotification(userId: number, message: string) {
    // 1. Get user to find telegramChatId
    try {
      const user = await this.usersService.findOne(userId);
      if (user.telegramChatId) {
        // In a real app, call Telegram API
        this.logger.log(`[TELEGRAM STUB] Sending to ChatID ${user.telegramChatId}: ${message}`);
      } else {
        this.logger.log(`[TELEGRAM STUB] User ${userId} has no Telegram Chat ID. Message: ${message}`);
      }
    } catch (e) {
      this.logger.error(`Failed to send notification to user ${userId}: ${e.message}`);
    }
  }

  async findAllMy(userId: number) {
    return this.notificationsRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async markAsRead(id: number) {
    // mark as read
    await this.notificationsRepository.update(id, { isRead: true });
  }
}
