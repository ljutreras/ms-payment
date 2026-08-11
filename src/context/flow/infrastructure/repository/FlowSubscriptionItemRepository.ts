import config from '@app/config';
import { MongoRepository } from '@context/shared/infrastructure/persistance/mongo/MongoRepository';
import { MongoClientFactory } from '@context/shared/infrastructure/persistance/mongo/MongoClientFactory';
import { FlowSubscriptionItemContract } from '@context/flow/domain/contracts/FlowSubscriptionItemContract';
import { SubscriptionItemCreate } from '../class/subscription-item/SubscriptionItemCreate';
import { SubscriptionItemGet } from '../class/subscription-item/SubscriptionItemGet';
import { SubscriptionItemEdit } from '../class/subscription-item/SubscriptionItemEdit';
import { SubscriptionItemDelete } from '../class/subscription-item/SubscriptionItemDelete';
import { SubscriptionItemList } from '../class/subscription-item/SubscriptionItemList';

export class FlowSubscriptionItemRepository extends MongoRepository implements FlowSubscriptionItemContract {
  constructor(clientFactory: MongoClientFactory) {
    super(clientFactory, 'subscription_item');
  }

  async create(name: string, amount: number, currency: string): Promise<any> {
    let params = `amount${amount}apiKey${config.FLOW.API_KEY}currency${currency}name${name}`;

    const response = SubscriptionItemCreate.create(params, name, amount, currency);
    return response;
  }

  async get(itemId: number): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}itemId${itemId}`;
    const response = SubscriptionItemGet.create(params, itemId);
    return response;
  }

  async edit(itemId: number, name: string, amount: number, changeType: string): Promise<any> {
    let params = `amount${amount}apiKey${config.FLOW.API_KEY}changeType${changeType}itemId${itemId}name${name}`;
    
    const response = SubscriptionItemEdit.create(params, itemId, name, amount, changeType);
    return response;
  }

  async delete(itemId: number, changeType: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}changeType${changeType}itemId${itemId}`;
    const response = SubscriptionItemDelete.create(params, itemId, changeType);
    return response;
  }

  async list(start?: number, limit?: number, filter?: string): Promise<any> {
    let params = `apiKey${config.FLOW.API_KEY}`;
    if (filter) params += `filter${filter}`;
    if (limit !== undefined) params += `limit${limit}`;
    if (start !== undefined) params += `start${start}`;
    
    const response = SubscriptionItemList.create(params, start, limit, filter);
    return response;
  }
} 