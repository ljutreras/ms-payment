import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionDeleteItem extends AbsSignature {
    readonly subscriptionId: string;
    readonly itemId: number;

    constructor(params: string, subscriptionId: string, itemId: number) {
        super(params);
        this.subscriptionId = subscriptionId;
        this.itemId = itemId;
    }

    static async create(params: string, subscriptionId: string, itemId: number): Promise<any> {
        return await new SubscriptionDeleteItem(params, subscriptionId, itemId).subscriptionDeleteItem();
    }

    async subscriptionDeleteItem() {
        const url = `${config.FLOW.HOST_URL}/api/subscription/deleteItem`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            subscriptionId: this.subscriptionId,
            itemId: this.itemId.toString(),
            s: this.signature
        });

        try {
            const response = await axios.post(url, data);
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 