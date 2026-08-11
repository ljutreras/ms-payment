import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerDeleteCardRegister extends AbsSignature {
    readonly customerId: string;

    constructor(params: string, customerId: string) {
        super(params);
        this.customerId = customerId;
    };

    /**
     * Creates a new customer.
     * 
     * @param params - The parameters to be signed.
     * @param customerId - The customerId of the customer.
     * @returns A Promise that resolves to the created customer.
     */
    static async create(params: string, customerId: string): Promise<any> {
        return await new CustomerDeleteCardRegister(params, customerId).delete();
    };

    async delete() {
        const url = `${config.FLOW.HOST_URL}/api/customer/unRegister`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            customerId: this.customerId,
            s: this.signature
        });
        try {
            const response = await axios.post(url, data);
            const result = {
                customerId: this.customerId,
                email: response.data.email,
                userName: response.data.name,
                creditCardType: response.data.creditCardType ?? '',
                last4CardDigits: response.data.last4CardDigits ?? '',
                registerDate: response.data.registerDate ?? ''
            }
            return result
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
