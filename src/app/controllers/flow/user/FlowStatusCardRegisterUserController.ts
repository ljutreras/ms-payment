import { Request, Response, NextFunction } from 'express';
import { BaseController } from '../../BaseController';
import { FlowUserUseCase } from '@context/flow/application/FlowUserUseCase';
import { HttpException, HttpStatus } from '@nestjs/common';

export class FlowStatusCardRegisterUserController implements BaseController {
  constructor(
    private flowUserUseCase: FlowUserUseCase,
  ) { }

  async run(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const response = await this.flowUserUseCase.statusCardRegister(req.query.token as string);
      res.status(HttpStatus.OK).send({ data: response });
    } catch (e: any) {
      const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
      res.status(errorStatus).send({ data: e })
      throw new HttpException(e, errorStatus)
    }

  }
}
