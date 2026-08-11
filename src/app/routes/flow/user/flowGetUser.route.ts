import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowGetUserController } from '@app/controllers/flow/user/FlowGetUserController';

export const register = (router: Router) => {
  const getController: FlowGetUserController = container.get('Controller.Flow.Get.User');
  router.get('/payment/flow/user/get', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
