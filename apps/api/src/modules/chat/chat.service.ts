import { Injectable } from '@nestjs/common';

/**
 * Scaffold service for direct/group messaging. Persistence (conversations, messages,
 * read receipts) should be backed by Prisma models once designed; the gateway below
 * demonstrates the real-time transport via Socket.IO.
 */
@Injectable()
export class ChatService {
  listConversations(userId: string) {
    return { success: true, message: `Conversations for user ${userId} (stub)`, items: [] };
  }

  getMessages(conversationId: string) {
    return { success: true, message: `Messages for conversation ${conversationId} (stub)`, items: [] };
  }

  sendMessage(conversationId: string, senderId: string, content: string) {
    return {
      success: true,
      message: 'Message sent (stub)',
      data: { conversationId, senderId, content, sentAt: new Date().toISOString() },
    };
  }
}
