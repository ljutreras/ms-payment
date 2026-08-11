import config from '@app/config';
import { MongoRepository } from '@context/shared/infrastructure/persistance/mongo/MongoRepository';
import { MongoClientFactory } from '@context/shared/infrastructure/persistance/mongo/MongoClientFactory';
import { FlowPaymentContract } from '@context/flow/domain/contracts/FlowPaymentContract';
import { PaymentCreate } from '../class/payment/PaymentCreate';
import { PaymentCreateEmail } from '../class/payment/PaymentCreateEmail';
import { PaymentGetStatus } from '../class/payment/PaymentGetStatus';
import { PaymentGetStatusByCommerceId } from '../class/payment/PaymentGetStatusByCommerceId';
import { PaymentGetStatusByFlowOrder } from '../class/payment/PaymentGetStatusByFlowOrder';
import { PaymentGetStatusExtended } from '../class/payment/PaymentGetStatusExtended';
import { PaymentGetStatusByCommerceIdExtended } from '../class/payment/PaymentGetStatusByCommerceIdExtended';
import { PaymentGetStatusByFlowOrderExtended } from '../class/payment/PaymentGetStatusByFlowOrderExtended';
import { PaymentGetPayments } from '../class/payment/PaymentGetPayments';

export class FlowPaymentRepository extends MongoRepository implements FlowPaymentContract {
  constructor(clientFactory: MongoClientFactory) {
    super(clientFactory, 'payment');
  }

  async create(commerceOrder: string, subject: string, currency: string, amount: number, email: string, paymentMethod: number, urlConfirmation: string, urlReturn: string): Promise<any> {
    const params = `amount${amount}apiKey${config.FLOW.API_KEY}commerceOrder${commerceOrder}currency${currency}email${email}paymentMethod${paymentMethod}subject${subject}urlConfirmation${urlConfirmation}urlReturn${urlReturn}`;
    const response = PaymentCreate.create(params, commerceOrder, subject, currency, amount, email, paymentMethod, urlConfirmation, urlReturn);
    return response;
  }

  async createEmail(commerceOrder: string, subject: string, currency: string, amount: number, email: string, urlConfirmation: string, urlReturn: string): Promise<any> {
    const params = `amount${amount}apiKey${config.FLOW.API_KEY}commerceOrder${commerceOrder}currency${currency}email${email}subject${subject}urlConfirmation${urlConfirmation}urlReturn${urlReturn}`;
    const response = PaymentCreateEmail.create(params, commerceOrder, subject, currency, amount, email, urlConfirmation, urlReturn);
    return response;
  }

  async getStatus(token: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}token${token}`;
    const response = PaymentGetStatus.create(params, token);
    return response;
  }

  async getStatusByCommerceId(commerceId: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}commerceId${commerceId}`;
    const response = PaymentGetStatusByCommerceId.create(params, commerceId);
    return response;
  }

  async getStatusByFlowOrder(flowOrder: number): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}flowOrder${flowOrder}`;
    const response = PaymentGetStatusByFlowOrder.create(params, flowOrder);
    return response;
  }

  async getStatusExtended(token: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}token${token}`;
    const response = PaymentGetStatusExtended.create(params, token);
    return response;
  }

  async getStatusByCommerceIdExtended(commerceId: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}commerceId${commerceId}`;
    const response = PaymentGetStatusByCommerceIdExtended.create(params, commerceId);
    return response;
  }

  async getStatusByFlowOrderExtended(flowOrder: number): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}flowOrder${flowOrder}`;
    const response = PaymentGetStatusByFlowOrderExtended.create(params, flowOrder);
    return response;
  }

  async getPayments(date: string, start?: number, limit?: number): Promise<any> {
    let params = `apiKey${config.FLOW.API_KEY}date${date}`;
    if (start !== undefined) params += `start${start}`;
    if (limit !== undefined) params += `limit${limit}`;
    
    const response = PaymentGetPayments.create(params, date, start, limit);
    return response;
  }
} 