export interface FlowSubscriptionItemContract {
  // Subscription Items services
  create(name: string, amount: number, currency: string): Promise<any>;
  get(itemId: number): Promise<any>;
  edit(itemId: number, name: string, amount: number, changeType: string): Promise<any>;
  delete(itemId: number, changeType: string): Promise<any>;
  list(start?: number, limit?: number, filter?: string): Promise<any>;
} 