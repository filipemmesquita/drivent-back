import * as activitieRepository from '@/repositories/activities-repository';
import dayjs from 'dayjs';
import 'dayjs/locale/pt';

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
