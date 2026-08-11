import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowListUsersController } from '@app/controllers/flow/user/FlowListUsersController';

export const register = (router: Router) => {
  const getController: FlowListUsersController = container.get('Controller.Flow.List.Users');
  router.get('/payment/flow/user/list', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
