import { Request, Response, NextFunction } from 'express';
import { BaseController } from '../../BaseController';
import { FlowUserUseCase } from '@context/flow/application/FlowUserUseCase';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ValidateId } from '@context/shared/infrastructure/functions/ValidateId';
import { ValidateEmail } from '@context/shared/infrastructure/functions/ValidateEmail';

export class FlowEditUserController implements BaseController {
  constructor(
    private flowUserUseCase: FlowUserUseCase,
  ) { }

  async run(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name, externalId } = req.body;
      const email = ValidateEmail.create(req.body.email)
      const customerId = ValidateId.create(req.body.customerId)
      const response = await this.flowUserUseCase.edit(customerId, name, email, externalId);
      res.status(HttpStatus.OK).send({ data: response });
    } catch (e: any) {
      const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
      res.status(errorStatus).send({ data: e.response })
      throw new HttpException(e.response, errorStatus)
    }

  }
}
