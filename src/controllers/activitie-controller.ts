import { Request, Response } from 'express';
import * as activitiesServices from '@/services/activities-services';

export async function getActivities(req: Request, res: Response) {
  const { date } = req.query;

  const activities = await activitiesServices.getActivities(date as string);

  res.status(200).send(activities);
}

export async function getActivitiesDays(req: Request, res: Response) {
  const days = await activitiesServices.getActivitiesDays();

  res.status(200).send(days);
}
