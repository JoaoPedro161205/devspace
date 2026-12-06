import { Injectable } from '@nestjs/common';

/**
 * Scaffold service for in-app notifications (likes, comments, follows, mentions).
 * Intended to consume domain events published via RabbitMqService and fan them out
 * over WebSocket (see NotificationsGateway) and/or persisted storage.
 */
@Injectable()
export class NotificationsService {
  findAll(userId: string) {
    return { success: true, message: `Notifications for user ${userId} (stub)`, items: [] };
  }

  markAsRead(id: string) {
    return { success: true, message: `Notification ${id} marked as read (stub)` };
  }

  markAllAsRead(userId: string) {
    return { success: true, message: `All notifications for user ${userId} marked as read (stub)` };
  }
}
