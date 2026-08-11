import { Router, Request, Response, NextFunction } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionItemCreateController } from '@app/controllers/flow/subscription-item/FlowSubscriptionItemCreateController';

export const register = (router: Router) => {
    const flowSubscriptionItemCreateController = container.get<FlowSubscriptionItemCreateController>('FlowSubscriptionItemCreateController');
    router.post('/payment/flow/subscription-item/create', (req: Request, res: Response, next: NextFunction) => {
        return flowSubscriptionItemCreateController.run(req, res, next);
    });
};
