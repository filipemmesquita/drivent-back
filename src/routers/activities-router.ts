import { getActivitiesDays } from '@/controllers/activityController';
import { Router } from 'express';

const activityRouter = Router();

activityRouter.get('/days', getActivitiesDays);

export { activityRouter };
