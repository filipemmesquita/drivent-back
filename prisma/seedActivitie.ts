import { PrismaClient, Activitie } from '@prisma/client';
import seedActivitiesLocations from './seedActivitieLocation';
import dayjs from 'dayjs';

const prisma = new PrismaClient();

type CreateActivity = Omit<Activitie, 'id' | 'updatedAt' | 'createdAt'>;

const activitieData: CreateActivity[] = [];

for (let i = 0; i < 3; i++) {
  activitieData.push(
    {
      activityLocationId:1,
      title: `Minecraft: montando o PC ideal`,
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
      startAt:9,
      endsAt:10,
      vacancies: 25
    },
    {
      activityLocationId:2,
      title: 'LoL: montando o PC ideal',
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
      startAt:11,
      endsAt:12,
      vacancies: 22
    },
    {
      activityLocationId:3,
      title: 'LoL: montando o PC ideal',
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
      startAt:10,
      endsAt:12,
      vacancies: 27
    }
  );
}

export async function seedActivities() {
  const activities = await prisma.activitie.findFirst();
  if(!activities){
    await seedActivitiesLocations()
    await prisma.activitie.createMany({
      data: activitieData,
    });
  }
}
