import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionItemDeleteController } from '@app/controllers/flow/subscription-item/FlowSubscriptionItemDeleteController';

export const register = (router: Router) => {
    const flowSubscriptionItemDeleteController = container.get<FlowSubscriptionItemDeleteController>('FlowSubscriptionItemDeleteController');
    router.delete('/payment/flow/subscription-item/delete/:itemId/:changeType', (req: Request, res: Response, next: NextFunction) => {
        return flowSubscriptionItemDeleteController.run(req, res, next);
    });
};