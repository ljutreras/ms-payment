import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerChargeToCard extends AbsSignature {
    readonly customerId: string;
    readonly amount: number;
    readonly subject: string;
    readonly commerceOrder: string;

    constructor(params: string, customerId: string, amount: number, subject: string, commerceOrder: string) {
        super(params);
        this.customerId = customerId
        this.amount = amount
        this.subject = subject
        this.commerceOrder = commerceOrder
    };

    static async create(params: string, customerId: string, amount: number, subject: string, commerceOrder: string): Promise<any> {
        return await new CustomerChargeToCard(params, customerId, amount, subject, commerceOrder).charge();
    };

    async charge() {
        const url = `${config.FLOW.HOST_URL}/api/customer/charge`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            customerId:this.customerId,
            amount:this.amount as any,
            subject:this.subject,
            commerceOrder:this.commerceOrder,
            s: this.signature
        });
        try {
            const response = await axios.post(url, data);
            return response.data
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
