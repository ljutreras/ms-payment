import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerCardRegister extends AbsSignature {
    readonly customerId: string;
    readonly urlReturn: string;

    constructor(params: string, customerId: string, urlReturn: string) {
        super(params);
        this.customerId = customerId;
        this.urlReturn = urlReturn;
    };

    static async create(params: string, customerId: string, urlReturn: string): Promise<any> {
        return await new CustomerCardRegister(params, customerId, urlReturn).register();
    };

    async register() {
        const url = `${config.FLOW.HOST_URL}/api/customer/register`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            customerId: this.customerId,
            url_return: this.urlReturn,
            s: this.signature
        });
        try {
            const response = await axios.post(url, data);
            return `${response.data.url}?token=${response.data.token}`
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    };
};
