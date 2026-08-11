import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowChargeToCardUserController } from '@app/controllers/flow/user/FlowChargeToCardUserController';

export const register = (router: Router) => {
  const getController: FlowChargeToCardUserController = container.get('Controller.Flow.Charge.Card');
  router.post('/payment/flow/user/charge-card', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
