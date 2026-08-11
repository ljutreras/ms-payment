import config from '@app/config';
import { MongoRepository } from '@context/shared/infrastructure/persistance/mongo/MongoRepository';
import { MongoClientFactory } from '@context/shared/infrastructure/persistance/mongo/MongoClientFactory';
import { FlowUserContract } from '@context/flow/domain/contracts/FlowUserContract';
import { CustomerCreate } from '@context/flow/infrastructure/class/user/CustomerCreate';
import { ListCustomers } from '@context/flow/infrastructure/class/user/ListCustomers';
import { CustomerEdit } from '@context/flow/infrastructure/class/user/CustomerEdit';
import { CustomerGet } from '@context/flow/infrastructure/class/user/CustomerGet';
import { CustomerCharges } from '@context/flow/infrastructure/class/user/CustomerCharges';
import { CustomerSubscription } from '@context/flow/infrastructure/class/user/CustomerSubscription';
import { CustomerDelete } from '../class/user/CustomerDelete';
import { CustomerCardRegister } from '../class/user/CustomerCardRegister';
import { CustomerDeleteCardRegister } from '../class/user/CustomerDeleteCardRegister';
import { CustomerChargeToCard } from '../class/user/CustomerChargeToCard';
import { CustomerStatusCardRegister } from '../class/user/CustomerStatusCardRegister';

export class FlowUserRepository extends MongoRepository implements FlowUserContract {
  constructor(clientFactory: MongoClientFactory) {
    super(clientFactory, 'payment');
  }

  async create(name: string, email: string, externalId: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}email${email}externalId${externalId}name${name}`
      const response = CustomerCreate.create(params, name, email, externalId);
      return response
  }

  async list() {
      const params = `apiKey${config.FLOW.API_KEY}status1`
      const response = ListCustomers.create(params);
      return response
  }

  async edit(customerId: string, name: string, email: string, externalId: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}customerId${customerId}email${email}externalId${externalId}name${name}`
      const response = CustomerEdit.create(params, customerId, name, email, externalId);
      return response
  }

  async get(customerId: string): Promise<any> {
    const params = `apiKey${config.FLOW.API_KEY}customerId${customerId}`
    const response = await CustomerGet.create(params, customerId);
    return response;
  }

  async getCharges(customerId: string, fromDate: string, status: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}customerId${customerId}fromDate${fromDate}status${status}`
      const response = CustomerCharges.create(params, customerId, fromDate, status);
      return response;
  }

  async getSubscriptions(customerId: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}customerId${customerId}`
      const response = CustomerSubscription.create(params, customerId);
      return response;
  }

  async delete(customerId: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}customerId${customerId}`
      const response = CustomerDelete.create(params, customerId);
      return response;
  }

  async cardRegister(customerId: string, urlReturn: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}customerId${customerId}url_return${urlReturn}`
      const response = CustomerCardRegister.create(params, customerId, urlReturn);
      return response;
  }

  async deleteCardRegistered(customerId: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}customerId${customerId}`
      const response = CustomerDeleteCardRegister.create(params, customerId);
      return response;
  }

  async chargeToCard(customerId: string, amount: number, subject: string, commerceOrder: string): Promise<any> {
      const params = `amount${amount}apiKey${config.FLOW.API_KEY}commerceOrder${commerceOrder}customerId${customerId}subject${subject}`
      const response = CustomerChargeToCard.create(params, customerId, amount, subject, commerceOrder);
      return response;
  }

  async statusCardRegister(token: string): Promise<any> {
      const params = `apiKey${config.FLOW.API_KEY}token${token}`
      const response = CustomerStatusCardRegister.create(params, token);
      return response;
  }
}
