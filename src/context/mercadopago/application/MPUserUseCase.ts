import { MPPayData } from "../domain/class/MPPayData";
import { MPUserContract } from "../domain/contracts/MPUserContract";

export class MPUserUseCase {
  constructor(
    private mpUser: MPUserContract,
  ) { }

  async pay(data: MPPayData): Promise<any> {
    return this.mpUser.pay(data);
  }
}
