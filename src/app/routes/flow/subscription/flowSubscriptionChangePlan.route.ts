import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionChangePlanController } from '@app/controllers/flow/subscription/FlowSubscriptionChangePlanController';

export const register = (router: Router) => {
  const getController: FlowSubscriptionChangePlanController = container.get('Controller.Flow.Subscription.ChangePlan');
  router.post('/payment/flow/subscription/changePlan', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
}; 