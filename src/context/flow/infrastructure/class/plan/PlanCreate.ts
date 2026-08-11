import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class PlanCreate extends AbsSignature {
    readonly planId: string;
    readonly name: string;
    readonly currency: string;
    readonly amount: number;
    readonly interval: number;
    readonly intervalCount: number;
    readonly periodsNumber?: number;
    readonly trialPeriodDays?: number;

    constructor(params: string, planId: string, name: string, currency: string, amount: number, interval: number, intervalCount: number, periodsNumber?: number, trialPeriodDays?: number) {
        super(params);
        this.planId = planId;
        this.name = name;
        this.currency = currency;
        this.amount = amount;
        this.interval = interval;
        this.intervalCount = intervalCount;
        this.periodsNumber = periodsNumber;
        this.trialPeriodDays = trialPeriodDays;
    }

    static async create(params: string, planId: string, name: string, currency: string, amount: number, interval: number, intervalCount: number, periodsNumber?: number, trialPeriodDays?: number): Promise<any> {
        return await new PlanCreate(params, planId, name, currency, amount, interval, intervalCount, periodsNumber, trialPeriodDays).planCreate();
    }

    async planCreate() {
        const url = `${config.FLOW.HOST_URL}/api/plans/create`;
        const data: any = {
            apiKey: config.FLOW.API_KEY,
            planId: this.planId,
            name: this.name,
            currency: this.currency,
            amount: this.amount.toString(),
            interval: this.interval.toString(),
            interval_count: this.intervalCount.toString(),
            s: this.signature
        };

        if (this.periodsNumber !== undefined) data.periods_number = this.periodsNumber.toString();
        if (this.trialPeriodDays !== undefined) data.trial_period_days = this.trialPeriodDays.toString();

        try {
            const response = await axios.post(url, new URLSearchParams(data));
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 