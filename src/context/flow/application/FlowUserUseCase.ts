import { FlowUserContract } from "../domain/contracts/FlowUserContract";

export class FlowUserUseCase {
  constructor(
    private flowUser: FlowUserContract,
  ) { }

  async create(name: string, email: string, externalId: string): Promise<any> {
    return this.flowUser.create(name, email, externalId);
  }

  async list(): Promise<any> {
    return this.flowUser.list();
  }

  async edit(customerId: string, name: string, email: string, externalId: string): Promise<any> {
    return this.flowUser.edit(customerId, name, email, externalId);
  }

  async get(customerId: string): Promise<any> {
    return this.flowUser.get(customerId);
  }

  async getCharges(customerId: string, fromDate: string, status: string): Promise<any> {
    return this.flowUser.getCharges(customerId, fromDate, status);
  }

  async getSubscriptions(customerId: string): Promise<any> {
    return this.flowUser.getSubscriptions(customerId);
  }

  async delete(customerId: string): Promise<any> {
    return this.flowUser.delete(customerId);
  }

  async cardRegister(customerId: string, urlReturn: string): Promise<any> {
    return this.flowUser.cardRegister(customerId, urlReturn);
  }

  async deleteCardRegistered(customerId: string): Promise<any> {
    return this.flowUser.deleteCardRegistered(customerId);
  }

  async chargeToCard(customerId: string, amount: number, subject: string, commerceOrder: string): Promise<any> {
    return this.flowUser.chargeToCard(customerId, amount, subject, commerceOrder);
  }

  async statusCardRegister(token: string): Promise<any> {
    return this.flowUser.statusCardRegister(token);
  }
}
