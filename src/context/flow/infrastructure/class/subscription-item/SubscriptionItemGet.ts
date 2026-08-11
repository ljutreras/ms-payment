import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionItemGet extends AbsSignature {
    readonly itemId: number;

    constructor(params: string, itemId: number) {
        super(params);
        this.itemId = itemId;
    }

    static async create(params: string, itemId: number): Promise<any> {
        return await new SubscriptionItemGet(params, itemId).subscriptionItemGet();
    }

    async subscriptionItemGet() {
        const url = `${config.FLOW.HOST_URL}/api/subscription_item/get`;
        const queryParams = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            itemId: this.itemId.toString(),
            s: this.signature
        });

        try {
            const response = await axios.get(`${url}?${queryParams}`);
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 