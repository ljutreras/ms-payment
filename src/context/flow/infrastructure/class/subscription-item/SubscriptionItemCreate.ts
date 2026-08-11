import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionItemCreate extends AbsSignature {
    readonly name: string;
    readonly amount: number;
    readonly currency: string;  

    constructor(params: string, name: string, amount: number, currency: string) {
        super(params);
        this.name = name;
        this.amount = amount;
        this.currency = currency;
    }

    static async create(params: string, name: string, amount: number, currency: string): Promise<any> {
        return await new SubscriptionItemCreate(params, name, amount, currency).subscriptionItemCreate();
    }

    async subscriptionItemCreate() {
        const url = `${config.FLOW.HOST_URL}/api/subscription_item/create`;
        const data: any = {
            apiKey: config.FLOW.API_KEY,
            name: this.name,
            amount: this.amount.toString(),
            currency: this.currency,
            s: this.signature
        };

        try {
            const response = await axios.post(url, new URLSearchParams(data));
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 