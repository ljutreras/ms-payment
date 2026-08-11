import { Request, Response, NextFunction } from 'express';
import { BaseController } from '../../BaseController';
import { FlowUserUseCase } from '@context/flow/application/FlowUserUseCase';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ValidateId } from '@context/shared/infrastructure/functions/ValidateId';
import config from '@app/config';

export class FlowCardRegisterUserController implements BaseController {
  constructor(
    private flowUserUseCase: FlowUserUseCase,
  ) { }

  async run(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const customerId = ValidateId.create(req.body.customerId)
      const urlReturn = `${config.FLOW.URL_RETURN}/?route=${req.body.urlReturn}`
      const response = await this.flowUserUseCase.cardRegister(customerId, urlReturn);
      res.status(HttpStatus.OK).send({ data: response });
    } catch (e: any) {
      const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
      res.status(errorStatus).send({ data: e.response })
      throw new HttpException(e.response, errorStatus)
    }

  }
}
