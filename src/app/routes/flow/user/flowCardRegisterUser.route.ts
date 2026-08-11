import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowCardRegisterUserController } from '@app/controllers/flow/user/FlowCardRegisterUserController';

export const register = (router: Router) => {
  const getController: FlowCardRegisterUserController = container.get('Controller.Flow.Card.Register');
  router.post('/payment/flow/user/card-register', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
