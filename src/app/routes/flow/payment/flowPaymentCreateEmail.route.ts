import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowPaymentCreateEmailController } from '@app/controllers/flow/payment/FlowPaymentCreateEmailController';

export const register = (router: Router) => {
  const getController: FlowPaymentCreateEmailController = container.get('Controller.Flow.Payment.CreateEmail');
  router.post('/payment/flow/payment/createEmail', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
}; 