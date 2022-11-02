import { getActivities, getActivitiesDays } from '@/controllers/activitie-controller';
import { Router } from 'express';

const activityRouter = Router();

activityRouter.get('/', getActivities);
activityRouter.get('/days', getActivitiesDays);

export { activityRouter };
