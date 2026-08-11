import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class CustomerStatusCardRegister extends AbsSignature {
    readonly token: string;

    constructor(params: string, token: string) {
        super(params);
        this.token = token;
    };

    static async create(params: string, token: string): Promise<any> {
        return await new CustomerStatusCardRegister(params, token).register();
    };

    async register() {
        const url = `${config.FLOW.HOST_URL}/api/customer/getRegisterStatus`;
        const data = {
            apiKey: config.FLOW.API_KEY,
            token: this.token,
            s: this.signature,
        };
        try {
            const response = await axios.get(url, { params: data });
            return response.data;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e, errorStatus);
        }
    };
};
