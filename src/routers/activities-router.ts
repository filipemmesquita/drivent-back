import { getActivities, getActivitiesDays } from '@/controllers/activitie-controller';
import { authenticateToken } from '@/middlewares';
import { Router } from 'express';

const activityRouter = Router();

activityRouter.get('/', authenticateToken, getActivities);
activityRouter.get('/days', authenticateToken, getActivitiesDays);

export { activityRouter };
