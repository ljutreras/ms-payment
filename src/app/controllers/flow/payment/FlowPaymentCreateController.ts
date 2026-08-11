import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import { BaseController } from '../../BaseController';
import { FlowPaymentUseCase } from '@context/flow/application/FlowPaymentUseCase';

export class FlowPaymentCreateController implements BaseController {
  constructor(
    private flowPaymentUseCase: FlowPaymentUseCase
  ) {}

  async run(req: Request, res: Response, next: NextFunction) {
    try {
      const { commerceOrder, subject, currency, amount, email, paymentMethod, urlConfirmation, urlReturn } = req.body;
      
      const result = await this.flowPaymentUseCase.create(
        commerceOrder,
        subject,
        currency,
        amount,
        email,
        paymentMethod,
        urlConfirmation,
        urlReturn
      );
      
      res.status(httpStatus.OK).json(result);
    } catch (error) {
      next(error);
    }
  }
} 