import { NextFunction, Request, Response, Router } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionItemGetController } from '@app/controllers/flow/subscription-item/FlowSubscriptionItemGetController';

export const register = (router: Router) => {
    const flowSubscriptionItemGetController = container.get<FlowSubscriptionItemGetController>('FlowSubscriptionItemGetController');
    router.get('/payment/flow/subscription-item/get/:itemId', (req: Request, res: Response, next: NextFunction) => {
        return flowSubscriptionItemGetController.run(req, res, next);
    });
};