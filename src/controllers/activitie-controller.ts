import { Request, Response } from 'express';
import * as activitiesServices from '@/services/activities-services';


export async function getActivities(req: Request, res:Response){
    const activities = await activitiesServices.getActivities()

    res.status(200).send(activities)
}