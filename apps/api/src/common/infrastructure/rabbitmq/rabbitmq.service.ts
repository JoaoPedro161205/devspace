import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as amqp from 'amqp-connection-manager';
import type { ChannelWrapper } from 'amqp-connection-manager';
import type { ConfirmChannel } from 'amqplib';

export interface DomainEvent<T = unknown> {
  eventName: string;
  payload: T;
  occurredAt: string;
}

/**
 * Thin wrapper around RabbitMQ used to publish domain events (e.g. `user.registered`,
 * `post.created`, `notification.created`) across the platform. Consumers can be added
 * per-module (e.g. notifications, gamification) by binding queues to `RABBITMQ_EXCHANGE`.
 */
@Injectable()
export class RabbitMqService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RabbitMqService.name);
  private connection!: amqp.AmqpConnectionManager;
  private channelWrapper!: ChannelWrapper;
  private readonly exchange: string;

  constructor(private readonly configService: ConfigService) {
    this.exchange = this.configService.get<string>('rabbitmq.exchange', 'devspace.events');
  }

  onModuleInit(): void {
    const url = this.configService.get<string>('rabbitmq.url', 'amqp://guest:guest@localhost:5672');

    this.connection = amqp.connect([url]);
    this.connection.on('connect', () => this.logger.log('Connected to RabbitMQ'));
    this.connection.on('disconnect', (err) =>
      this.logger.warn(`Disconnected from RabbitMQ: ${err?.err?.message}`),
    );

    this.channelWrapper = this.connection.createChannel({
      json: true,
      setup: (channel: ConfirmChannel) => channel.assertExchange(this.exchange, 'topic', { durable: true }),
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.channelWrapper?.close();
    await this.connection?.close();
  }

  async publish<T>(routingKey: string, payload: T): Promise<void> {
    const event: DomainEvent<T> = {
      eventName: routingKey,
      payload,
      occurredAt: new Date().toISOString(),
    };

    try {
      await this.channelWrapper.publish(this.exchange, routingKey, event);
    } catch (error) {
      this.logger.error(`Failed to publish event "${routingKey}": ${(error as Error).message}`);
    }
  }
}
