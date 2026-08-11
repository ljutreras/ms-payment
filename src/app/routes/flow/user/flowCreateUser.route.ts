import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowCreateUserController } from '@app/controllers/flow/user/FlowCreateUserController';

export const register = (router: Router) => {
  const getController: FlowCreateUserController = container.get('Controller.Flow.Create.User');
  router.post('/payment/flow/user/create', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
