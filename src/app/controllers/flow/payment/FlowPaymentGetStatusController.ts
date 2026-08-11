import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import { BaseController } from '../../BaseController';
import { FlowPaymentUseCase } from '@context/flow/application/FlowPaymentUseCase';

export class FlowPaymentGetStatusController implements BaseController {
  constructor(
    private flowPaymentUseCase: FlowPaymentUseCase
  ) {}

  async run(req: Request, res: Response, next: NextFunction) {
    try {
      const { token } = req.query;
      
      const result = await this.flowPaymentUseCase.getStatus(token as string);
      
      res.status(httpStatus.OK).json(result);
    } catch (error) {
      next(error);
    }
  }
} 