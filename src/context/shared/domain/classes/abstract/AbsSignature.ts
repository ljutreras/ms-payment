import config from "@app/config";
import CryptoJS from "crypto-js";


export abstract class AbsSignature {
    readonly signature: any;

    constructor(params: string) {
        this.signature = CryptoJS.HmacSHA256(params, config.FLOW.SECRET_KEY).toString(CryptoJS.enc.Hex);
    };
};