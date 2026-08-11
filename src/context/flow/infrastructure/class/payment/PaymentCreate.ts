import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class PaymentCreate extends AbsSignature {
    readonly commerceOrder: string;
    readonly subject: string;
    readonly currency: string;
    readonly amount: number;
    readonly email: string;
    readonly paymentMethod: number;
    readonly urlConfirmation: string;
    readonly urlReturn: string;

    constructor(params: string, commerceOrder: string, subject: string, currency: string, amount: number, email: string, paymentMethod: number, urlConfirmation: string, urlReturn: string) {
        super(params);
        this.commerceOrder = commerceOrder;
        this.subject = subject;
        this.currency = currency;
        this.amount = amount;
        this.email = email;
        this.paymentMethod = paymentMethod;
        this.urlConfirmation = urlConfirmation;
        this.urlReturn = urlReturn;
    }

    static async create(params: string, commerceOrder: string, subject: string, currency: string, amount: number, email: string, paymentMethod: number, urlConfirmation: string, urlReturn: string): Promise<any> {
        return await new PaymentCreate(params, commerceOrder, subject, currency, amount, email, paymentMethod, urlConfirmation, urlReturn).paymentCreate();
    }

    async paymentCreate() {
        const url = `${config.FLOW.HOST_URL}/api/payment/create`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            commerceOrder: this.commerceOrder,
            subject: this.subject,
            currency: this.currency,
            amount: this.amount.toString(),
            email: this.email,
            paymentMethod: this.paymentMethod.toString(),
            urlConfirmation: this.urlConfirmation,
            urlReturn: this.urlReturn,
            s: this.signature
        });

        try {
            const response = await axios.post(url, data);
            return {
                url: response.data.url,
                token: response.data.token,
                flowOrder: response.data.flowOrder
            };
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }
    }
} 