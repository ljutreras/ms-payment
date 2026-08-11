import axios from "axios"
import { HttpException, HttpStatus } from "@nestjs/common"
import { AbsSignature } from "@context/shared/domain/classes/abstract/AbsSignature";
import config from "@app/config";

export class ListCustomers extends AbsSignature {
    constructor(params: string) {
        super(params);
    };

    static async create(params: string): Promise<any> {
        return await new ListCustomers(params).list();
    };

    async list() {
        const url = `${config.FLOW.HOST_URL}/api/customer/list`;
        const data = {
            apiKey: config.FLOW.API_KEY,
            status: 1,
            s: this.signature
        };
        try {
            const response = await axios.get(url, { params: data });
            return response.data
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
