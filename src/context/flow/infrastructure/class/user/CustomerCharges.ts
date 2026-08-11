import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerCharges extends AbsSignature {
    readonly customerId: string;
    readonly fromDate: string;
    readonly status: string

    constructor(params: string, customerId: string, fromDate: string, status: string) {
        super(params)
        this.customerId = customerId;
        this.fromDate = fromDate;
        this.status = status;
    };

    static create(params: string, customerId: string, fromDate: string, status: string): Promise<any> {
        return new CustomerCharges(params, customerId, fromDate, status).getCharges();
    };

    async getCharges() {
        const url = `${config.FLOW.HOST_URL}/api/customer/getCharges`;
        const data = {
            apiKey: config.FLOW.API_KEY,
            customerId: this.customerId,
            fromDate: this.fromDate,
            status: this.status,
            s: this.signature
        };

        try {
            const response = await axios.get(url, { params: data });
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
