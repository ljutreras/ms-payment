import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionListController } from '@app/controllers/flow/subscription/FlowSubscriptionListController';

export const register = (router: Router) => {
  const getController: FlowSubscriptionListController = container.get('Controller.Flow.Subscription.List');
  router.get('/payment/flow/subscription/list', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
}; 