import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class PaymentGetPayments extends AbsSignature {
    readonly date: string;
    readonly start?: number;
    readonly limit?: number;

    constructor(params: string, date: string, start?: number, limit?: number) {
        super(params);
        this.date = date;
        this.start = start;
        this.limit = limit;
    }

    static async create(params: string, date: string, start?: number, limit?: number): Promise<any> {
        return await new PaymentGetPayments(params, date, start, limit).paymentGetPayments();
    }

    async paymentGetPayments() {
        const url = `${config.FLOW.HOST_URL}/api/payment/getPayments`;
        const queryParams: any = {
            apiKey: config.FLOW.API_KEY,
            date: this.date,
            s: this.signature
        };

        if (this.start !== undefined) queryParams.start = this.start.toString();
        if (this.limit !== undefined) queryParams.limit = this.limit.toString();

        try {
            const response = await axios.get(`${url}?${new URLSearchParams(queryParams)}`);
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 