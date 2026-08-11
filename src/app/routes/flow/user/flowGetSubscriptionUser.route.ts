import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowGetSubscriptionsUserController } from '@app/controllers/flow/user/FlowGetSubscriptionsUserController';

export const register = (router: Router) => {
  const getController: FlowGetSubscriptionsUserController = container.get('Controller.Flow.Subscriptions.User');
  router.get('/payment/flow/user/get-subscriptions', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
