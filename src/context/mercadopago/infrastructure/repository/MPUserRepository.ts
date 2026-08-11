import { MongoRepository } from '@context/shared/infrastructure/persistance/mongo/MongoRepository';
import { MongoClientFactory } from '@context/shared/infrastructure/persistance/mongo/MongoClientFactory';
import { MPUserContract } from '@context/mercadopago/domain/contracts/MPUserContract';
import { MPPayData } from '@context/mercadopago/domain/class/MPPayData';
import { Pay } from '../class/user/Pay';

export class MPUserRepository extends MongoRepository implements MPUserContract {
  constructor(clientFactory: MongoClientFactory) {
    super(clientFactory, 'payment');
  }

  async pay(data: MPPayData): Promise<any> {
      const response = Pay.create(data);
      return response
  }
}
