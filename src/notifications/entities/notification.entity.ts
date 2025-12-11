import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../../users/entities/user.entity';

export enum NotificationType {
    INFO = 'INFO',
    ALERT = 'ALERT',
    REMINDER = 'REMINDER',
}

@Entity('notifications')
export class Notification {
    @PrimaryGeneratedColumn('increment', { name: 'notification_id' })
    notificationId: number;

    @Column({ name: 'user_id' })
    userId: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;

    @Column({
        type: 'enum',
        enum: NotificationType,
        default: NotificationType.INFO,
    })
    type: NotificationType;

    @Column()
    message: string;

    @Column({ default: false, name: 'is_read' })
    isRead: boolean;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;
}
