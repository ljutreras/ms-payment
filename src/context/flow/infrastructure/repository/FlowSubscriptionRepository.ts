import config from '@app/config';
import { MongoRepository } from '@context/shared/infrastructure/persistance/mongo/MongoRepository';
import { MongoClientFactory } from '@context/shared/infrastructure/persistance/mongo/MongoClientFactory';
import { FlowSubscriptionContract } from '@context/flow/domain/contracts/FlowSubscriptionContract';
import { SubscriptionCreate } from '../class/subscription/SubscriptionCreate';
import { SubscriptionGet } from '../class/subscription/SubscriptionGet';
import { SubscriptionCancel } from '../class/subscription/SubscriptionCancel';
import { SubscriptionList } from '../class/subscription/SubscriptionList';
import { SubscriptionAddItem } from '../class/subscription/SubscriptionAddItem';
import { SubscriptionEditItem } from '../class/subscription/SubscriptionEditItem';
import { SubscriptionDeleteItem } from '../class/subscription/SubscriptionDeleteItem';
import { SubscriptionChangePlan } from '../class/subscription/SubscriptionChangePlan';
import { SubscriptionChangePlanPreview } from '../class/subscription/SubscriptionChangePlanPreview';
import { SubscriptionChangePlanCancel } from '../class/subscription/SubscriptionChangePlanCancel';
import { CustomerGet } from '../class/user/CustomerGet';

export class FlowSubscriptionRepository extends MongoRepository implements FlowSubscriptionContract {
  constructor(clientFactory: MongoClientFactory) {
    super(clientFactory, 'payment');
  }

  async create(planId: string, customerId: string, subscription_start?: string, couponId?: string, trialPeriodDays?: number): Promise<any> {
    const paramsCustomer = `apiKey${config.FLOW.API_KEY}customerId${customerId}`
    const responseCustomer = await CustomerGet.create(paramsCustomer, customerId);
    if (responseCustomer.creditCardType !== null) {
      let params = `apiKey${config.FLOW.API_KEY}customerId${customerId}planId${planId}`;
      if (subscription_start) params += `subscription_start${subscription_start}`;
      if (couponId) params += `couponId${couponId}`;
      if (trialPeriodDays !== undefined) params += `trial_period_days${trialPeriodDays}`;
      
      const response = SubscriptionCreate.create(params, customerId, planId, subscription_start, couponId, trialPeriodDays);
      return response;
    }
    return 'User without credit card'
  }

  async get(subscriptionId: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}subscriptionId${subscriptionId}`
    const response = SubscriptionGet.create(params, subscriptionId);
    return response
  }

  async cancel(subscriptionId: string, atPeriodEnd: boolean = true): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}at_period_end${atPeriodEnd ? 1 : 0}subscriptionId${subscriptionId}`
    const response = SubscriptionCancel.create(params, subscriptionId, atPeriodEnd);
    return response
  }

  async list(start?: number, limit?: number, filter?: string): Promise<any> {
    let params = `apiKey${config.FLOW.API_KEY}`;
    if (start !== undefined) params += `start${start}`;
    if (limit !== undefined) params += `limit${limit}`;
    if (filter) params += `filter${filter}`;
    
    const response = SubscriptionList.create(params, start, limit, filter);
    return response;
  }

  async addItem(subscriptionId: string, itemId: number): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}itemId${itemId}subscriptionId${subscriptionId}`;
    const response = SubscriptionAddItem.create(params, subscriptionId, itemId);
    return response;
  }

  async editItem(subscriptionId: string, itemId: number): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}itemId${itemId}subscriptionId${subscriptionId}`;
    const response = SubscriptionEditItem.create(params, subscriptionId, itemId);
    return response;
  }

  async deleteItem(subscriptionId: string, itemId: number): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}itemId${itemId}subscriptionId${subscriptionId}`;
    const response = SubscriptionDeleteItem.create(params, subscriptionId, itemId);
    return response;
  }

  async changePlan(subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string): Promise<any> {
    let params = `apiKey${config.FLOW.API_KEY}newPlanId${newPlanId}subscriptionId${subscriptionId}`;
    if (startDateOfNewPlan) params += `startDateOfNewPlan${startDateOfNewPlan}`;
    
    const response = SubscriptionChangePlan.create(params, subscriptionId, newPlanId, startDateOfNewPlan);
    return response;
  }

  async changePlanPreview(subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string): Promise<any> {
    let params = `apiKey${config.FLOW.API_KEY}newPlanId${newPlanId}subscriptionId${subscriptionId}`;
    if (startDateOfNewPlan) params += `startDateOfNewPlan${startDateOfNewPlan}`;
    
    const response = SubscriptionChangePlanPreview.create(params, subscriptionId, newPlanId, startDateOfNewPlan);
    return response;
  }

  async changePlanCancel(subscriptionId: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}subscriptionId${subscriptionId}`;
    const response = SubscriptionChangePlanCancel.create(params, subscriptionId);
    return response;
  }
}
