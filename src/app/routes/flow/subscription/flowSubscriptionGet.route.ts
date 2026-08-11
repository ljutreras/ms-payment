import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionGetController } from '@app/controllers/flow/subscription/FlowSubscriptionGetController';

export const register = (router: Router) => {
  const getController: FlowSubscriptionGetController = container.get('Controller.Flow.Get.Subscription');
  router.get('/payment/flow/subscription/get', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
