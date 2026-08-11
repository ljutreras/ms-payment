import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionCreateController } from '@app/controllers/flow/subscription/FlowSubscriptionCreateController';

export const register = (router: Router) => {
  const getController: FlowSubscriptionCreateController = container.get('Controller.Flow.Create.Subscription');
  router.post('/payment/flow/subscription/create', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
