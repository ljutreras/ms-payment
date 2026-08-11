import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class SubscriptionList extends AbsSignature {
    readonly start?: number;
    readonly limit?: number;
    readonly filter?: string;

    constructor(params: string, start?: number, limit?: number, filter?: string) {
        super(params);
        this.start = start;
        this.limit = limit;
        this.filter = filter;
    }

    static async create(params: string, start?: number, limit?: number, filter?: string): Promise<any> {
        return await new SubscriptionList(params, start, limit, filter).subscriptionList();
    }

    async subscriptionList() {
        const url = `${config.FLOW.HOST_URL}/api/subscription/list`;
        const queryParams: any = {
            apiKey: config.FLOW.API_KEY,
            s: this.signature
        };

        if (this.start !== undefined) queryParams.start = this.start.toString();
        if (this.limit !== undefined) queryParams.limit = this.limit.toString();
        if (this.filter) queryParams.filter = this.filter;

        try {
            const response = await axios.get(`${url}?${new URLSearchParams(queryParams)}`);
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 