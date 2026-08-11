import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { MPPayController } from '@app/controllers/mercadopago/user/MPPayController';

export const register = (router: Router) => {
  const getController: MPPayController = container.get('Controller.MP.Pay');
  router.post('/payment/mercadopago/user/pay', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
