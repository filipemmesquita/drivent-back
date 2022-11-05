import { Request, Response } from 'express';
import * as activitiesServices from '@/services/activities-services';
import httpStatus from 'http-status';

export async function getActivities(req: Request, res: Response) {
  const { date } = req.query;

  const activities = await activitiesServices.getActivities(date as string);

  res.status(200).send(activities);
}

export async function getActivitiesDays(req: Request, res: Response) {
  const days = await activitiesServices.getActivitiesDays();

  res.status(200).send(days);
}

export async function registerUserToActivity(req: Request, res: Response) {
  const userId = res.locals.userId;
  const activitieId = Number(req.params.id);
  const registration = await activitiesServices.registerUserToActivity(userId, activitieId);
  res.sendStatus(httpStatus.CREATED);
}

export async function removeUserFromActivity(req: Request, res: Response) {
  const userId = res.locals.userId;
  const activitieId = Number(req.params.id);
  const deletion = await activitiesServices.removeUserFromActivity(userId, activitieId);
  res.sendStatus(httpStatus.OK);
}

export async function checkRegistrationStatus(req: Request, res: Response) {
  const userId = res.locals.userId;
  const activitieId = Number(req.params.id);
  const status = await activitiesServices.checkRegistrationStatus(userId, activitieId);
  res.status(200).send({isSubscribed: status});
}
