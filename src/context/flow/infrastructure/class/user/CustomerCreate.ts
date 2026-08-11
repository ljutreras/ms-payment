import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerCreate extends AbsSignature {
    readonly name: string;
    readonly email: string;
    readonly externalId: string;

    constructor(params: string, name: string, email: string, externalId: string) {
        super(params);
        this.name = name;
        this.email = email;
        this.externalId = externalId;
    };

    static async create(params: string, name: string, email: string, externalId: string): Promise<any> {
        return await new CustomerCreate(params, name, email, externalId).customerCreate();
    };

    async customerCreate() {
        const url = `${config.FLOW.HOST_URL}/api/customer/create`;
        const data = new URLSearchParams({
            apiKey: config.FLOW.API_KEY,
            name: this.name,
            email: this.email,
            externalId: this.externalId,
            s: this.signature
        });
        try {
            const response = await axios.post(url, data);
            const result = {
                customerId: response.data.customerId,
                email: response.data.email,
                userName: response.data.name,
            }
            return result
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
