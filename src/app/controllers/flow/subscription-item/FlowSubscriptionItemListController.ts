import { Request, Response, NextFunction } from 'express';
import { HttpStatus } from '@nestjs/common';
import { BaseController } from '@app/controllers/BaseController';
import { FlowSubscriptionItemUseCase } from '@context/flow/application/FlowSubscriptionItemUseCase';

export class FlowSubscriptionItemListController implements BaseController {
  constructor(private readonly flowSubscriptionItemUseCase: FlowSubscriptionItemUseCase) {}

  async run(req: Request, res: Response, next: NextFunction) {
    try {
      const { start, limit, filter } = req.query;
      console.log("🚀 ~ FlowSubscriptionItemListController ~ run ~ start, limit, filter:", start, limit, filter)

      const result = await this.flowSubscriptionItemUseCase.list(
        start ? parseInt(start as string) : undefined,
        limit ? parseInt(limit as string) : undefined,
        filter as string
      );

      res.status(HttpStatus.OK).json(result);
    } catch (error: any) {
      res.status(error.status || HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: error.message || 'Error listing subscription items',
        error: error.response || error
      });
    }
  }
} 