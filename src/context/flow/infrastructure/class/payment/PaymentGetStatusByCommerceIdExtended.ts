import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class PaymentGetStatusByCommerceIdExtended extends AbsSignature {
    readonly commerceId: string;

    constructor(params: string, commerceId: string) {
        super(params);
        this.commerceId = commerceId;
    }

    static async create(params: string, commerceId: string): Promise<any> {
        return await new PaymentGetStatusByCommerceIdExtended(params, commerceId).paymentGetStatusByCommerceIdExtended();
    }

    async paymentGetStatusByCommerceIdExtended() {
        const url = `${config.FLOW.HOST_URL}/api/payment/getStatusByCommerceIdExtended`;
        const queryParams = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            commerceId: this.commerceId,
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