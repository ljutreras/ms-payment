import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '@nestjs/common';
import { BaseController } from '@app/controllers/BaseController';
import { FlowSubscriptionItemUseCase } from '@context/flow/application/FlowSubscriptionItemUseCase';

export class FlowSubscriptionItemDeleteController implements BaseController {
  constructor(private readonly flowSubscriptionItemUseCase: FlowSubscriptionItemUseCase) {}

  async run(req: Request, res: Response, next: NextFunction) {
    try {
      const { itemId, changeType } = req.params;

      const result = await this.flowSubscriptionItemUseCase.delete(parseInt(itemId), changeType);

      res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: error.message || 'Error deleting subscription item',
        error: error.response || error
      });
    }
  }
} 