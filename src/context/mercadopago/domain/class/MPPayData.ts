import { IBackUrls } from "../interface/IBackUrls";

export class MPPayData {
    readonly title: string;
    readonly description: string;
    readonly quantity: number;
    readonly currencyId: string;
    readonly unitPrice: number;
    readonly backUrls: IBackUrls;

    constructor(title: string, description: string, quantity: number, currencyId: string, unitPrice: number, backUrls: IBackUrls) {
        this.title = title;
        this.description = description;
        this.quantity = quantity;
        this.currencyId = currencyId;
        this.unitPrice = unitPrice;
        this.backUrls = backUrls;
    }

    static create(title: string, description: string, quantity: number, currencyId: string, unitPrice: number, backUrls: IBackUrls) {
        return new MPPayData(title, description, quantity, currencyId, unitPrice, backUrls);
    }
}