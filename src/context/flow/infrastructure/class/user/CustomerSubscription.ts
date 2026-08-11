import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerSubscription extends AbsSignature {
    readonly customerId: string;

    constructor(params: string, customerId: string) {
        super(params)
        this.customerId = customerId;
    };
    
    static create(params: string, customerId: string): Promise<any> {
        return new CustomerSubscription(params, customerId).getSubscriptions();
    };

    async getSubscriptions() {
        const url = `${config.FLOW.HOST_URL}/api/customer/getSubscriptions`;
        const data = {
            apiKey: config.FLOW.API_KEY,
            customerId: this.customerId,
            s: this.signature
        };

        try {
            const response = await axios.get(url, { params: data });
            const result = response.data.data.map((element: any) => {
                return {
                    customerId: this.customerId,
                    subscriptionId: element.subscriptionId,
                    subscriptionName: element.planExternalId,
                    userName: element.name,
                    subscriptionStart: element.subscription_start ?? '',
                    subscriptionEnd: element.subscription_end ?? '',
                    nextCharge: element.next_invoice_date ?? '',
                }
            })
            return result;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
