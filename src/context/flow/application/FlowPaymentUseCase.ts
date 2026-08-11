import { FlowPaymentContract } from "../domain/contracts/FlowPaymentContract";

export class FlowPaymentUseCase {
  constructor(
    private flowPayment: FlowPaymentContract,
  ) { }

  async create(commerceOrder: string, subject: string, currency: string, amount: number, email: string, paymentMethod: number, urlConfirmation: string, urlReturn: string): Promise<any> {
    return this.flowPayment.create(commerceOrder, subject, currency, amount, email, paymentMethod, urlConfirmation, urlReturn);
  }

  async createEmail(commerceOrder: string, subject: string, currency: string, amount: number, email: string, urlConfirmation: string, urlReturn: string): Promise<any> {
    return this.flowPayment.createEmail(commerceOrder, subject, currency, amount, email, urlConfirmation, urlReturn);
  }

  async getStatus(token: string): Promise<any> {
    return this.flowPayment.getStatus(token);
  }

  async getStatusByCommerceId(commerceId: string): Promise<any> {
    return this.flowPayment.getStatusByCommerceId(commerceId);
  }

  async getStatusByFlowOrder(flowOrder: number): Promise<any> {
    return this.flowPayment.getStatusByFlowOrder(flowOrder);
  }

  async getStatusExtended(token: string): Promise<any> {
    return this.flowPayment.getStatusExtended(token);
  }

  async getStatusByCommerceIdExtended(commerceId: string): Promise<any> {
    return this.flowPayment.getStatusByCommerceIdExtended(commerceId);
  }

  async getStatusByFlowOrderExtended(flowOrder: number): Promise<any> {
    return this.flowPayment.getStatusByFlowOrderExtended(flowOrder);
  }

  async getPayments(date: string, start?: number, limit?: number): Promise<any> {
    return this.flowPayment.getPayments(date, start, limit);
  }
} 