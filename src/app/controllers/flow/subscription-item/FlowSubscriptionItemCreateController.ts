import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '@nestjs/common';
import { BaseController } from '@app/controllers/BaseController';
import { FlowSubscriptionItemUseCase } from '@context/flow/application/FlowSubscriptionItemUseCase';

export class FlowSubscriptionItemCreateController implements BaseController {
  constructor(private readonly flowSubscriptionItemUseCase: FlowSubscriptionItemUseCase) {}

  async run(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, amount, currency } = req.body;

      const result = await this.flowSubscriptionItemUseCase.create(
        name,
        amount,
        currency,
      );

      res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: error.message || 'Error creating subscription item',
        error: error.response || error
      });
    }
  }
} 