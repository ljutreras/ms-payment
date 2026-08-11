import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import { BaseController } from '../../BaseController';
import { FlowPaymentUseCase } from '@context/flow/application/FlowPaymentUseCase';

export class FlowPaymentGetPaymentsController implements BaseController {
  constructor(
    private flowPaymentUseCase: FlowPaymentUseCase
  ) {}

  async run(req: Request, res: Response, next: NextFunction) {
    try {
      const { date, start, limit } = req.query;
      
      const result = await this.flowPaymentUseCase.getPayments(
        date as string,
        start ? parseInt(start as string) : undefined,
        limit ? parseInt(limit as string) : undefined
      );
      
      res.status(httpStatus.OK).json(result);
    } catch (error) {
      next(error);
    }
  }
} 