import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class PaymentGetStatusByFlowOrderExtended extends AbsSignature {
    readonly flowOrder: number;

    constructor(params: string, flowOrder: number) {
        super(params);
        this.flowOrder = flowOrder;
    }

    static async create(params: string, flowOrder: number): Promise<any> {
        return await new PaymentGetStatusByFlowOrderExtended(params, flowOrder).paymentGetStatusByFlowOrderExtended();
    }

    async paymentGetStatusByFlowOrderExtended() {
        const url = `${config.FLOW.HOST_URL}/api/payment/getStatusByFlowOrderExtended`;
        const queryParams = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            flowOrder: this.flowOrder.toString(),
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