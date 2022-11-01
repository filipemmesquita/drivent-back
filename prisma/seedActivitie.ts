import { PrismaClient, Activitie } from '@prisma/client';
import dayjs from 'dayjs';

const prisma = new PrismaClient();

type CreateActivity = Omit<Activitie, 'id' | 'updatedAt' | 'createdAt'>;

const activitieData: CreateActivity[] = [];

for (let i = 0; i < 3; i++) {
  activitieData.push(
    {
      title: `Minecraft: montando o PC ideal`,
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
    },
    {
      title: 'LoL: montando o PC ideal',
      date: dayjs(`2022/10/2${i + 2}`).toDate(),
    },
  );
}

export async function seedActivities() {
  const activities = await prisma.activitie.findMany({});
  if (activities.length > 0) return;

  await prisma.activitie.createMany({
    data: activitieData,
  });
}
