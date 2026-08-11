import { NextFunction, Request, Response, Router } from 'express';
import container from '@app/dependency-injection';
import { FlowSubscriptionItemListController } from '@app/controllers/flow/subscription-item/FlowSubscriptionItemListController';

export const register = (router: Router) => {
    const flowSubscriptionItemListController = container.get<FlowSubscriptionItemListController>('FlowSubscriptionItemListController');
    router.get('/payment/flow/subscription-item/list', (req: Request, res: Response, next: NextFunction) => {
        return flowSubscriptionItemListController.run(req, res, next);
    });
};