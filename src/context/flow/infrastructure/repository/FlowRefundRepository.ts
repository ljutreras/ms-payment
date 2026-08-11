import config from '@app/config';
import { MongoRepository } from '@context/shared/infrastructure/persistance/mongo/MongoRepository';
import { MongoClientFactory } from '@context/shared/infrastructure/persistance/mongo/MongoClientFactory';
import { FlowRefundContract } from '@context/flow/domain/contracts/FlowRefundContract';
import { RefundCreate } from '../class/refund/RefundCreate';
import { RefundGetStatus } from '../class/refund/RefundGetStatus';
import { RefundCancel } from '../class/refund/RefundCancel';

export class FlowRefundRepository extends MongoRepository implements FlowRefundContract {
  constructor(clientFactory: MongoClientFactory) {
    super(clientFactory, 'refund');
  }

  async create(receiverEmail: string, refundCommerceOrder: string, serverUrl: string, urlCallback: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}receiverEmail${receiverEmail}refundCommerceOrder${refundCommerceOrder}serverUrl${serverUrl}urlCallback${urlCallback}`;
    const response = RefundCreate.create(params, receiverEmail, refundCommerceOrder, serverUrl, urlCallback);
    return response;
  }

  async getStatus(token: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}token${token}`;
    const response = RefundGetStatus.create(params, token);
    return response;
  }

  async cancel(refundId: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}refundId${refundId}`;
    const response = RefundCancel.create(params, refundId);
    return response;
  }
} 