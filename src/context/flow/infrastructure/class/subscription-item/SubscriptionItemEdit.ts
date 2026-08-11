import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionItemEdit extends AbsSignature {
    readonly itemId: number;
    readonly name: string;
    readonly amount: number;
    readonly changeType: string;

    constructor(params: string, itemId: number, name: string, amount: number, changeType: string) {
        super(params);
        this.itemId = itemId;
        this.name = name;
        this.amount = amount;
        this.changeType = changeType;
    }

    static async create(params: string, itemId: number, name: string, amount: number, changeType: string): Promise<any> {
        return await new SubscriptionItemEdit(params, itemId, name, amount, changeType).subscriptionItemEdit();
    }

    async subscriptionItemEdit() {
        const url = `${config.FLOW.HOST_URL}/api/subscription_item/edit`;
        const data: any = {
            apiKey: config.FLOW.API_KEY,
            itemId: this.itemId.toString(),
            name: this.name,
            amount: this.amount.toString(),
            changeType: this.changeType,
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