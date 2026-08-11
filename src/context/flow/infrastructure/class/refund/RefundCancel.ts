import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class RefundCancel extends AbsSignature {
    readonly refundId: string;

    constructor(params: string, refundId: string) {
        super(params);
        this.refundId = refundId;
    }

    static async create(params: string, refundId: string): Promise<any> {
        return await new RefundCancel(params, refundId).refundCancel();
    }

    async refundCancel() {
        const url = `${config.FLOW.HOST_URL}/api/refund/cancel`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            refundId: this.refundId,
            s: this.signature
        });

        try {
            const response = await axios.post(url, data);
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 