export interface FlowSubscriptionContract {
  // Subscription services
  create(planId: string, customerId: string, subscription_start?: string, couponId?: string, trialPeriodDays?: number): Promise<any>;
  get(subscriptionId: string): Promise<any>;
  cancel(subscriptionId: string, atPeriodEnd?: boolean): Promise<any>;
  list(start?: number, limit?: number, filter?: string): Promise<any>;
  
  // Subscription items
  addItem(subscriptionId: string, itemId: number): Promise<any>;
  editItem(subscriptionId: string, itemId: number): Promise<any>;
  deleteItem(subscriptionId: string, itemId: number): Promise<any>;
  
  // Plan changes
  changePlan(subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string): Promise<any>;
  changePlanPreview(subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string): Promise<any>;
  changePlanCancel(subscriptionId: string): Promise<any>;
}
