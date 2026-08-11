import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '@nestjs/common';
import { BaseController } from '@app/controllers/BaseController';
import { FlowSubscriptionItemUseCase } from '@context/flow/application/FlowSubscriptionItemUseCase';

export class FlowSubscriptionItemGetController implements BaseController {
  constructor(private readonly flowSubscriptionItemUseCase: FlowSubscriptionItemUseCase) {}

  async run(req: Request, res: Response, next: NextFunction) {    
    try {
      const { itemId } = req.params;

      const result = await this.flowSubscriptionItemUseCase.get(parseInt(itemId));

      res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: error.message || 'Error getting subscription item',
        error: error.response || error
      });
    }
  }
} 