import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionCancelController } from '@app/controllers/flow/subscription/FlowSubscriptionCancelController';

export const register = (router: Router) => {
  const getController: FlowSubscriptionCancelController = container.get('Controller.Flow.Cancel.Subscription');
  router.post('/payment/flow/subscription/cancel', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
