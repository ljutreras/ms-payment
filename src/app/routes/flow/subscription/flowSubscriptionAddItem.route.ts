import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionAddItemController } from '@app/controllers/flow/subscription/FlowSubscriptionAddItemController';

export const register = (router: Router) => {
  const getController: FlowSubscriptionAddItemController = container.get('Controller.Flow.Subscription.AddItem');
  router.post('/payment/flow/subscription/addItem', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
}; 