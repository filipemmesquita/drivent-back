import { PrismaClient, Activitie } from '@prisma/client';
import seedActivitiesLocations from './seedActivitieLocation';
import dayjs from 'dayjs';
import set from "date-fns/set"

const prisma = new PrismaClient();

type CreateActivity = Omit<Activitie, 'id' | 'updatedAt' | 'createdAt'>;

const activitieData: CreateActivity[] = [];

for (let i = 0; i < 3; i++) {
  activitieData.push(
    {
      activityLocationId:1,
      title: `Minecraft: montando o PC ideal`,
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
      startAt:new Date("2022-11-21T10:00:31.820Z"),
      endsAt: new Date("2022-11-21T12:00:31.820Z"),
      vacancies: 25
    },
    {
      activityLocationId:2,
      title: 'LoL: montando o PC ideal',
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
      startAt:new Date("2022-11-21T09:00:31.820Z"),
      endsAt:new Date("2022-11-21T11:30:31.820Z"),
      vacancies: 22
    },
    {
      activityLocationId:3,
      title: 'LoL: montando o PC ideal',
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
      startAt:new Date("2022-11-21T09:00:31.820Z"),
      endsAt:new Date("2022-11-21T10:00:31.820Z"),
      vacancies: 0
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
