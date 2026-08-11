import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowRedirectController } from '@app/controllers/flow/user/FlowRedirectController';

export const register = (router: Router) => {
  const getController: FlowRedirectController = container.get('Controller.Flow.Redirect');
  router.post('/payment/flow/redirect', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
