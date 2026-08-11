import { MPPayData } from "../class/MPPayData";

export interface MPUserContract {
  pay(data: MPPayData): Promise<any>;
}
