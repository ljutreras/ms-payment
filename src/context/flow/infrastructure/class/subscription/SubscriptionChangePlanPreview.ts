import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionChangePlanPreview extends AbsSignature {
    readonly subscriptionId: string;
    readonly newPlanId: string;
    readonly startDateOfNewPlan?: string;

    constructor(params: string, subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string) {
        super(params);
        this.subscriptionId = subscriptionId;
        this.newPlanId = newPlanId;
        this.startDateOfNewPlan = startDateOfNewPlan;
    }

    static async create(params: string, subscriptionId: string, newPlanId: string, startDateOfNewPlan?: string): Promise<any> {
        return await new SubscriptionChangePlanPreview(params, subscriptionId, newPlanId, startDateOfNewPlan).subscriptionChangePlanPreview();
    }

    async subscriptionChangePlanPreview() {
        const url = `${config.FLOW.HOST_URL}/api/subscription/changePlanPreview`;
        const data: any = {
            apiKey: config.FLOW.API_KEY,
            subscriptionId: this.subscriptionId,
            newPlanId: this.newPlanId,
            s: this.signature
        };

        if (this.startDateOfNewPlan) data.startDateOfNewPlan = this.startDateOfNewPlan;

        try {
            const response = await axios.post(url, new URLSearchParams(data));
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 