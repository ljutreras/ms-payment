import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionCreate extends AbsSignature {
    readonly planId: string;
    readonly customerId: string;
    readonly subscription_start?: string;
    readonly couponId?: string;
    readonly trialPeriodDays?: number;

    constructor(params: string, customerId: string, planId: string, subscription_start?: string, couponId?: string, trialPeriodDays?: number) {
        super(params);
        this.customerId = customerId;
        this.planId = planId;
        this.subscription_start = subscription_start;
        this.couponId = couponId;
        this.trialPeriodDays = trialPeriodDays;
    };

    static async create(params: string, customerId: string, planId: string, subscription_start?: string, couponId?: string, trialPeriodDays?: number): Promise<any> {
        return await new SubscriptionCreate(params, customerId, planId, subscription_start, couponId, trialPeriodDays).subscription();
    };

    async subscription() {
        const url = `${config.FLOW.HOST_URL}/api/subscription/create`;
        const data: any = {
            apiKey: config.FLOW.API_KEY,
            planId: this.planId,
            customerId: this.customerId,
            s: this.signature
        };

        if (this.subscription_start) data.subscription_start = this.subscription_start;
        if (this.couponId) data.couponId = this.couponId;
        if (this.trialPeriodDays !== undefined) data.trial_period_days = this.trialPeriodDays.toString();
        try {
            const response = await axios.post(url, new URLSearchParams(data));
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
