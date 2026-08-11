import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowPaymentCreateController } from '@app/controllers/flow/payment/FlowPaymentCreateController';

export const register = (router: Router) => {
  const getController: FlowPaymentCreateController = container.get('Controller.Flow.Payment.Create');
  router.post('/payment/flow/payment/create', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
}; 