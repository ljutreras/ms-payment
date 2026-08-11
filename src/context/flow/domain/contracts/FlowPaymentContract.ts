export interface FlowPaymentContract {
  // Payment services
  create(commerceOrder: string, subject: string, currency: string, amount: number, email: string, paymentMethod: number, urlConfirmation: string, urlReturn: string): Promise<any>;
  createEmail(commerceOrder: string, subject: string, currency: string, amount: number, email: string, urlConfirmation: string, urlReturn: string): Promise<any>;
  getStatus(token: string): Promise<any>;
  getStatusByCommerceId(commerceId: string): Promise<any>;
  getStatusByFlowOrder(flowOrder: number): Promise<any>;
  getStatusExtended(token: string): Promise<any>;
  getStatusByCommerceIdExtended(commerceId: string): Promise<any>;
  getStatusByFlowOrderExtended(flowOrder: number): Promise<any>;
  getPayments(date: string, start?: number, limit?: number): Promise<any>;
} 