export interface FlowRefundContract {
  // Refund services
  create(receiverEmail: string, refundCommerceOrder: string, serverUrl: string, urlCallback: string): Promise<any>;
  getStatus(token: string): Promise<any>;
  cancel(refundId: string): Promise<any>;
} 