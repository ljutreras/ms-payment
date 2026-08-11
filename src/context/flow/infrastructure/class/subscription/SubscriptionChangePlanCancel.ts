import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionChangePlanCancel extends AbsSignature {
    readonly subscriptionId: string;

    constructor(params: string, subscriptionId: string) {
        super(params);
        this.subscriptionId = subscriptionId;
    }

    static async create(params: string, subscriptionId: string): Promise<any> {
        return await new SubscriptionChangePlanCancel(params, subscriptionId).subscriptionChangePlanCancel();
    }

    async subscriptionChangePlanCancel() {
        const url = `${config.FLOW.HOST_URL}/api/subscription/changePlanCancel`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            subscriptionId: this.subscriptionId,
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