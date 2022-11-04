import { checkRegistrationStatus, getActivities, getActivitiesDays, registerUserToActivity, removeUserFromActivity } from '@/controllers/activitie-controller';
import { authenticateToken } from '@/middlewares';
import { Router } from 'express';

const activityRouter = Router();

activityRouter.get('/', authenticateToken, getActivities);
activityRouter.get('/days', authenticateToken, getActivitiesDays);
activityRouter.post('/:id', authenticateToken, registerUserToActivity);
activityRouter.delete('/:id', authenticateToken,removeUserFromActivity);
activityRouter.get('/:id',authenticateToken,checkRegistrationStatus)

export { activityRouter };
