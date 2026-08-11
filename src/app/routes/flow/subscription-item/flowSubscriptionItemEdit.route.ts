import { NextFunction, Request, Response, Router } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionItemEditController } from '@app/controllers/flow/subscription-item/FlowSubscriptionItemEditController';

export const register = (router: Router) => {
    const flowSubscriptionItemEditController = container.get<FlowSubscriptionItemEditController>('FlowSubscriptionItemEditController');
    router.put('/payment/flow/subscription-item/edit/:itemId', (req: Request, res: Response, next: NextFunction) => {
        return flowSubscriptionItemEditController.run(req, res, next);
    });
};