import { FlowRefundContract } from "../domain/contracts/FlowRefundContract";

export class FlowRefundUseCase {
  constructor(
    private flowRefund: FlowRefundContract,
  ) { }

  async create(receiverEmail: string, refundCommerceOrder: string, serverUrl: string, urlCallback: string): Promise<any> {
    return this.flowRefund.create(receiverEmail, refundCommerceOrder, serverUrl, urlCallback);
  }

  async getStatus(token: string): Promise<any> {
    return this.flowRefund.getStatus(token);
  }

  async cancel(refundId: string): Promise<any> {
    return this.flowRefund.cancel(refundId);
  }
} 