import * as activitieRepository from '@/repositories/activities-repository';
import dayjs from 'dayjs';
import 'dayjs/locale/pt';
import { noVacanciesError, timeConflict } from './errors';

dayjs.locale('pt');

export async function getActivities(date: string) {
  const activities = await activitieRepository.getActivities(date);
  return activities;
}

export async function getActivitiesDays() {
  const days = await activitieRepository.getActivitiesDays();
  return days.map((day) => {
    const weekName = dayjs(day.date).format('dddd').split('-')[0];
    const callendarTime = dayjs(day.date).format('DD/MM');
    return `${weekName}, ${callendarTime}`;
  });
}

export async function registerUserToActivity(userId: number, activitieId: number) {
  const newActivity = await activitieRepository.getSingleActivity(activitieId);
  if (newActivity.vacancies <= 0) throw noVacanciesError();
  const userActivities = await activitieRepository.getUserActivities(userId);
  userActivities.forEach((activity) => {
    if (dayjs(newActivity.date).isSame(activity.date)) {
      const newStart = dayjs(newActivity.startAt, 'HH:mm:ss');
      const newEnd = dayjs(newActivity.endsAt, 'HH:mm:ss');
      const oldStart = dayjs(activity.startAt, 'HH:mm:ss');
      const oldEnd = dayjs(activity.endsAt, 'HH:mm:ss');
      checkTimeConflict(newStart,newEnd,oldStart,oldEnd);
    }
  });
  return await activitieRepository.createUsersActivities(userId, activitieId);
}

function checkTimeConflict(newStart: dayjs.Dayjs, newEnd: dayjs.Dayjs, oldStart: dayjs.Dayjs, oldEnd: dayjs.Dayjs) {
  if (
    ((newStart.isSame(oldStart) || newStart.isAfter(oldStart)) && newStart.isBefore(oldEnd)) ||
    (newEnd.isAfter(oldStart) && (newEnd.isSame(oldEnd) || newEnd.isBefore(oldEnd)))
  ) {
    throw timeConflict();
  }
  if (
    ((oldStart.isSame(newStart) || oldStart.isAfter(newStart)) && oldStart.isBefore(newEnd)) ||
    (oldEnd.isAfter(newStart) && (oldEnd.isSame(newEnd) || oldEnd.isBefore(newEnd)))
  ) {
    throw timeConflict();
  }
}

export async function removeUserFromActivity(userId: number, activitieId: number) {
  return await activitieRepository.deleteUsersActivities(userId, activitieId);
}

export async function checkRegistrationStatus(userId:number, activitieId:number){
  const status= await activitieRepository.getRegistrationStatus(userId,activitieId);
  if(status)
  return true;

  return false;
}
