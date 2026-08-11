import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class RefundCreate extends AbsSignature {
    readonly receiverEmail: string;
    readonly refundCommerceOrder: string;
    readonly serverUrl: string;
    readonly urlCallback: string;

    constructor(params: string, receiverEmail: string, refundCommerceOrder: string, serverUrl: string, urlCallback: string) {
        super(params);
        this.receiverEmail = receiverEmail;
        this.refundCommerceOrder = refundCommerceOrder;
        this.serverUrl = serverUrl;
        this.urlCallback = urlCallback;
    }

    static async create(params: string, receiverEmail: string, refundCommerceOrder: string, serverUrl: string, urlCallback: string): Promise<any> {
        return await new RefundCreate(params, receiverEmail, refundCommerceOrder, serverUrl, urlCallback).refundCreate();
    }

    async refundCreate() {
        const url = `${config.FLOW.HOST_URL}/api/refund/create`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            receiverEmail: this.receiverEmail,
            refundCommerceOrder: this.refundCommerceOrder,
            serverUrl: this.serverUrl,
            urlCallback: this.urlCallback,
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