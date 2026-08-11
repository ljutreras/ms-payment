import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowStatusCardRegisterUserController } from '@app/controllers/flow/user/FlowStatusCardRegisterUserController';

export const register = (router: Router) => {
  const getController: FlowStatusCardRegisterUserController = container.get('Controller.Flow.Status.Card.Register');
  router.get('/payment/flow/user/status/card-register', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
