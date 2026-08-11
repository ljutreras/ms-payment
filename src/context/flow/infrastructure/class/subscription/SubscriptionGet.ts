import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionGet extends AbsSignature {
    readonly subscriptionId: string;

    constructor(params: string, subscriptionId: string) {
        super(params);
        this.subscriptionId = subscriptionId;
    };

    static async create(params: string, subscriptionId: string): Promise<any> {
        return await new SubscriptionGet(params, subscriptionId).get();
    };

    async get() {
        const url = `${config.FLOW.HOST_URL}/api/subscription/get`;
        const data = {
            apiKey: config.FLOW.API_KEY,
            subscriptionId: this.subscriptionId,
            s: this.signature
        };
        try {
            const response = await axios.get(url, { params: data });
            /* const result = {
                customerId: response.data.customerId,
                planId: response.data.planId,
                subscriptionId: response.data.subscriptionId,
                subscriptionName: response.data.plan_name,
                subscriptionStart: response.data.subscription_start ?? '',
                subscriptionEnd: response.data.subscription_end ?? '',
                trialStart: response.data.trialStart ?? '',
                trialEnd: response.data.trial_end ?? '',
                nextCharge: response.data.next_invoice_date ?? '',
                status: response.data.status ?? 0,
            } */

            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
