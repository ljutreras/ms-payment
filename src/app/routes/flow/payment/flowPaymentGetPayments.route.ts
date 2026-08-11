import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowPaymentGetPaymentsController } from '@app/controllers/flow/payment/FlowPaymentGetPaymentsController';

export const register = (router: Router) => {
  const getController: FlowPaymentGetPaymentsController = container.get('Controller.Flow.Payment.GetPayments');
  router.get('/payment/flow/payment/getPayments', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
}; 