import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowGetChargesUserController } from '@app/controllers/flow/user/FlowGetChargesUserController';

export const register = (router: Router) => {
  const getController: FlowGetChargesUserController = container.get('Controller.Flow.Charges.User');
  router.get('/payment/flow/user/get-charges', (req: Request, res: Response, next: NextFunction) => {
    return getController.run(req, res, next);
  });
};
