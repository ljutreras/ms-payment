import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowEditUserController } from '@app/controllers/flow/user/FlowEditUserController';

export const register = (router: Router) => {
  const getController: FlowEditUserController = container.get('Controller.Flow.Edit.User');
  router.post('/payment/flow/user/edit', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
