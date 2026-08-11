import { FlowSubscriptionContract } from "../domain/contracts/FlowSubscriptionContract";

export class FlowSubscriptionUseCase {
  constructor(
    private flowSubscription: FlowSubscriptionContract,
  ) { }

  async create(planId: string, customerId: string, subscription_start?: string, couponId?: string, trialPeriodDays?: number): Promise<any> {
    return this.flowSubscription.create(planId, customerId, subscription_start, couponId, trialPeriodDays);
  }

  async get(subscriptionId: string): Promise<any> {
    return this.flowSubscription.get(subscriptionId);
  }

  async cancel(subscriptionId: string, atPeriodEnd?: boolean): Promise<any> {
    return this.flowSubscription.cancel(subscriptionId, atPeriodEnd);
  }

  async list(start?: number, limit?: number, filter?: string): Promise<any> {
    return this.flowSubscription.list(start, limit, filter);
  }

  async addItem(subscriptionId: string, itemId: number): Promise<any> {
    return this.flowSubscription.addItem(subscriptionId, itemId);
  }

  async editItem(subscriptionId: string, itemId: number): Promise<any> {
    return this.flowSubscription.editItem(subscriptionId, itemId);
  }

  async deleteItem(subscriptionId: string, itemId: number): Promise<any> {
    return this.flowSubscription.deleteItem(subscriptionId, itemId);
  }

  async changePlan(subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string): Promise<any> {
    return this.flowSubscription.changePlan(subscriptionId, newPlanId, startDateOfNewPlan);
  }

  async changePlanPreview(subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string): Promise<any> {
    return this.flowSubscription.changePlanPreview(subscriptionId, newPlanId, startDateOfNewPlan);
  }

  async changePlanCancel(subscriptionId: string): Promise<any> {
    return this.flowSubscription.changePlanCancel(subscriptionId);
  }
}
