import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionCancel extends AbsSignature {
    readonly subscriptionId: string;
    readonly atPeriodEnd: boolean;

    constructor(params: string, subscriptionId: string, atPeriodEnd: boolean = true) {
        super(params);
        this.subscriptionId = subscriptionId;
        this.atPeriodEnd = atPeriodEnd;
    };

    static async create(params: string, subscriptionId: string, atPeriodEnd: boolean = true): Promise<any> {
        return await new SubscriptionCancel(params, subscriptionId, atPeriodEnd).cancel();
    };

    async cancel() {
        const url = `${config.FLOW.HOST_URL}/api/subscription/cancel`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            at_period_end: this.atPeriodEnd ? "1" : "0",
            subscriptionId: this.subscriptionId,
            s: this.signature
        });
        try {
            const response = await axios.post(url, data);
            const result = {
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
            }

            return result
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
