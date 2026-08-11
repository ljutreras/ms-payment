import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class PlanGet extends AbsSignature {
    readonly planId: string;

    constructor(params: string, planId: string) {
        super(params);
        this.planId = planId;
    }

    static async create(params: string, planId: string): Promise<any> {
        return await new PlanGet(params, planId).planGet();
    }

    async planGet() {
        const url = `${config.FLOW.HOST_URL}/api/plans/get`;
        const queryParams = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            planId: this.planId,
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