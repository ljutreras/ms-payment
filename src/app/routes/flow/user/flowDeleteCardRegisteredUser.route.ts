import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowDeleteCardRegisteredUserController } from '@app/controllers/flow/user/FlowDeleteCardRegisteredUserController';

export const register = (router: Router) => {
  const getController: FlowDeleteCardRegisteredUserController = container.get('Controller.Flow.Delete.Card.Register');
  router.delete('/payment/flow/user/delete-card', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
