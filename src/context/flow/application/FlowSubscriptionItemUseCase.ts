import { FlowSubscriptionItemContract } from '@context/flow/domain/contracts/FlowSubscriptionItemContract';

export class FlowSubscriptionItemUseCase {
  constructor(private readonly subscriptionItemRepository: FlowSubscriptionItemContract) {}

  async create(name: string, amount: number, currency: string): Promise<any> {
    return await this.subscriptionItemRepository.create(name, amount, currency);
  }

  async get(itemId: number): Promise<any> {
    return await this.subscriptionItemRepository.get(itemId);
  }

  async edit(itemId: number, name: string, amount: number, changeType: string): Promise<any> {
    return await this.subscriptionItemRepository.edit(itemId, name, amount, changeType);
  }

  async delete(itemId: number, changeType: string): Promise<any> {
    return await this.subscriptionItemRepository.delete(itemId, changeType);
  }

  async list(start?: number, limit?: number, filter?: string): Promise<any> {
    return await this.subscriptionItemRepository.list(start, limit, filter);
  }
} 