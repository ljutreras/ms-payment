export interface FlowUserContract {
  create(name: string, email: string, externalId: string): Promise<any>;
  list(): Promise<any>;
  edit(customerId: string, name: string, email: string, externalId: string): Promise<any>;
  get(customerId: string): Promise<any>;
  getCharges(customerId: string, fromDate: string, status: string): Promise<any>;
  getSubscriptions(customerId: string): Promise<any>;
  delete(customerId: string): Promise<any>;
  cardRegister(customerId: string, urlReturn: string): Promise<any>;
  deleteCardRegistered(customerId: string): Promise<any>;
  chargeToCard(customerId: string, amount: number, subject: string, commerceOrder: string): Promise<any>;
  statusCardRegister(token: string): Promise<any>;
}
