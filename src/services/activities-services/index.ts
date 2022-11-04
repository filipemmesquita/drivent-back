import * as activitieRepository from '@/repositories/activities-repository';
import dayjs from 'dayjs';
import 'dayjs/locale/pt';
import { noVacanciesError, timeConflict } from './errors';

dayjs.locale('pt');

export async function getActivities() {
  const activities = await activitieRepository.getActivities();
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
