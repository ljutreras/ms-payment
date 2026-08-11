import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowDeleteUserController } from '@app/controllers/flow/user/FlowDeleteUserController';

export const register = (router: Router) => {
  const getController: FlowDeleteUserController = container.get('Controller.Flow.Delete.User');
  router.delete('/payment/flow/user/delete', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
