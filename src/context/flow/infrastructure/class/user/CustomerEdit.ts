import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerEdit extends AbsSignature {
    readonly customerId: string;
    readonly name: string;
    readonly email: string;
    readonly externalId: string;

    constructor(params: string, customerId: string, name: string, email: string, externalId: string) {
        super(params);
        this.customerId = customerId
        this.name = name;
        this.email = email;
        this.externalId = externalId;
    };

    static async create(params: string, customerId: string, name: string, email: string, externalId: string): Promise<any> {
        return await new CustomerEdit(params, customerId, name, email, externalId).edit();
    };

    async edit() {
        const url = `${config.FLOW.HOST_URL}/api/customer/edit`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            customerId: this.customerId,
            email: this.email,
            externalId: this.externalId,
            name: this.name,
            s: this.signature
        });
        try {
            const response = await axios.post(url, data);
            console.log("🚀 ~ CustomerEdit ~ edit ~ response:", response)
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
