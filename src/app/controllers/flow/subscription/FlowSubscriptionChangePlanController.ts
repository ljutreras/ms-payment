import { Request, Response, NextFunction } from 'express';
import { BaseController } from '../../BaseController';
import { FlowSubscriptionUseCase } from '@context/flow/application/FlowSubscriptionUseCase';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ValidateId } from '@context/shared/infrastructure/functions/ValidateId';

export class FlowSubscriptionChangePlanController implements BaseController {
  constructor(
    private flowSubscriptionUseCase: FlowSubscriptionUseCase,
  ) { }

  async run(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { subscriptionId, newPlanId, startDateOfNewPlan } = req.body;
      const validatedSubscriptionId = ValidateId.create(subscriptionId);
      
      const response = await this.flowSubscriptionUseCase.changePlan(
        validatedSubscriptionId, 
        newPlanId, 
        startDateOfNewPlan
      );
      
      res.status(HttpStatus.OK).send({ data: response });
    } catch (e: any) {
      const errorStatus = e.status ? e.status : HttpStatus.BAD_REQUEST;
      res.status(errorStatus).send({ data: e.response })
      throw new HttpException(e.response, errorStatus)
    }
  }
} 