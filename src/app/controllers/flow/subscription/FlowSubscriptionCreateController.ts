import { Request, Response, NextFunction } from 'express';
import { BaseController } from '../../BaseController';
import { FlowSubscriptionUseCase } from '@context/flow/application/FlowSubscriptionUseCase';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ValidateId } from '@context/shared/infrastructure/functions/ValidateId';

export class FlowSubscriptionCreateController implements BaseController {
  constructor(
    private flowUserUseCase: FlowSubscriptionUseCase,
  ) { }

  async run(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { planId, customerId, subscription_start, couponId, trialPeriodDays } = req.body;
      const validatedCustomerId = ValidateId.create(customerId);
      
      const response = await this.flowUserUseCase.create(
        planId, 
        validatedCustomerId, 
        subscription_start, 
        couponId, 
        trialPeriodDays
      );
      
      res.status(HttpStatus.OK).send({ data: response });
    } catch (e: any) {
      const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
      res.status(errorStatus).send({ data: e.response })
      throw new HttpException(e.response, errorStatus)
    }
  }
}
