import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionItemDelete extends AbsSignature {
    readonly itemId: number;
    readonly changeType: string;

    constructor(params: string, itemId: number, changeType: string) {
        super(params);
        this.itemId = itemId;
        this.changeType = changeType;
    }

    static async create(params: string, itemId: number, changeType: string): Promise<any> {
        return await new SubscriptionItemDelete(params, itemId, changeType).subscriptionItemDelete();
    }

    async subscriptionItemDelete() {
        const url = `${config.FLOW.HOST_URL}/api/subscription_item/delete`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            itemId: this.itemId.toString(),
            changeType: this.changeType,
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