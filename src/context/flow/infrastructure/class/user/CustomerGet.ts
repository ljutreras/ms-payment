import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";
import { ICustomerGet } from "../../interface/ICustomerGet";

export class CustomerGet extends AbsSignature {
    readonly customerId: string;

    constructor(params: string, customerId: string) {
        super(params)
        this.customerId = customerId;
    };
    
    static create(params: string, customerId: string): Promise<ICustomerGet> {
        return new CustomerGet(params, customerId).get();
    };

    async get() {
        const url = `${config.FLOW.HOST_URL}/api/customer/get`;
        const data = {
            apiKey: config.FLOW.API_KEY,
            customerId: this.customerId,
            s: this.signature
        };

        try {
            const response = await axios.get(url, { params: data });
            /* const result = {
                customerId: this.customerId,
                email: response.data.email,
                userName: response.data.name,
                creditCardType: response.data.creditCardType ?? '',
                last4CardDigits: response.data.last4CardDigits ?? '',
                registerDate: response.data.registerDate ?? ''
            } */
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
