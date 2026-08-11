import { Request, Response, NextFunction } from 'express';
import { BaseController } from '../../BaseController';
import { HttpException, HttpStatus } from '@nestjs/common';
import { MPUserUseCase } from '@context/mercadopago/application/MPUserUseCase';
import { MPPayData } from '@context/mercadopago/domain/class/MPPayData';

export class MPPayController implements BaseController {
  constructor(
    private mpUserUseCase: MPUserUseCase,
  ) { }

  async run(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const data = MPPayData.create(req.body.title, req.body.description, req.body.quantity, req.body.currencyId, req.body.unitPrice, req.body.backUrls);
      const response = await this.mpUserUseCase.pay(data);
      res.status(HttpStatus.OK).send({ data: response });
    } catch (e: any) {
      const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
      res.status(errorStatus).send({ data: e.response })
      throw new HttpException(e.response, errorStatus)
    }

  }
}
