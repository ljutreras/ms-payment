import config from "@app/config";
import { MercadoPagoConfig, Preference } from 'mercadopago';
import { HttpException, HttpStatus } from "@nestjs/common"
import { MPPayData } from "@context/mercadopago/domain/class/MPPayData";
import axios from "axios";

const client = new MercadoPagoConfig({ accessToken: config.MERCADOPAGO.ACCESS_TOKEN });
const preference = new Preference(client);

export class Pay {
    readonly data: MPPayData;

    constructor(data: MPPayData) {
        this.data = data;
    };

    static create(data: MPPayData) {
        return new Pay(data).pay();
    };

    async pay() {
        const body = {
            items: [
                {
                    id: String(Math.floor(100000 + Math.random() * 900000)),
                    title: this.data.title,
                    description: this.data.description,
                    quantity: this.data.quantity,
                    currency_id: this.data.currencyId,
                    unit_price: this.data.unitPrice
                }
            ],
            back_urls: this.data.backUrls,
            auto_return: 'approved'
        };

        try {
            const tinyUrl = 'https://api.tinyurl.com/create';
            const mpResult = await preference.create({ body })

            const tinyData = {
                url: mpResult.init_point,
                domain: 'tinyurl.com',
                description: "string"
            }

            const tinyUrlResponse = await axios.post(tinyUrl, tinyData, {
                headers: {
                    Authorization: `Bearer ${config.TINYURL.ACCESS_TOKEN}`,
                    'accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            });
            
            const response = {
                web: mpResult.init_point,
                mobile: tinyUrlResponse.data.data.tiny_url
            }

            return response;
        } catch (e: any) {
            const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
            throw new HttpException(e.response.data, errorStatus);
        }



    };
};
