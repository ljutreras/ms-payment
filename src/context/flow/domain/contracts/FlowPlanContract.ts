export interface FlowPlanContract {
  // Plan services
  create(planId: string, name: string, currency: string, amount: number, interval: number, intervalCount: number, periodsNumber?: number, trialPeriodDays?: number): Promise<any>;
  get(planId: string): Promise<any>;
  edit(planId: string, name: string, currency: string, amount: number, interval: number, intervalCount: number, periodsNumber?: number, trialPeriodDays?: number): Promise<any>;
  delete(planId: string): Promise<any>;
  list(start?: number, limit?: number, filter?: string): Promise<any>;
} 