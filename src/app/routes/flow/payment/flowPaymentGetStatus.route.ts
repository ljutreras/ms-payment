import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowPaymentGetStatusController } from '@app/controllers/flow/payment/FlowPaymentGetStatusController';

export const register = (router: Router) => {
  const getController: FlowPaymentGetStatusController = container.get('Controller.Flow.Payment.GetStatus');
  router.get('/payment/flow/payment/getStatus', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
}; 