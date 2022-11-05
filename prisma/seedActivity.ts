import { PrismaClient, Activitie } from '@prisma/client';
import seedActivitiesLocations from './seedActivitieLocation';
import dayjs from 'dayjs';

const prisma = new PrismaClient();

type CreateActivity = Omit<Activitie, 'id' | 'updatedAt' | 'createdAt'>;


const activitiesData: CreateActivity[] = [
  {
    activityLocationId:1,
    title: `O poder do cérebro e a neuroplasticidade`,
    date: dayjs(`2022/10/22`).toDate(),
    startAt:new Date("2022-11-21T09:00:31.820Z"),
    endsAt: new Date("2022-11-21T12:00:31.820Z"),
    vacancies: 25
  },
  {
    activityLocationId:2,
    title: `LoL: montando o PC ideal`,
    date: dayjs(`2022/10/22`).toDate(),
    startAt:new Date("2022-11-21T10:00:31.820Z"),
    endsAt: new Date("2022-11-21T11:00:31.820Z"),
    vacancies: 0
  },
  {
    activityLocationId:3,
    title: `Blockchain: como funciona e para que serve`,
    date: dayjs(`2022/10/22`).toDate(),
    startAt:new Date("2022-11-21T10:35:31.820Z"),
    endsAt: new Date("2022-11-21T11:45:31.823Z"),
    vacancies: 23
  },
  {
    activityLocationId:1,
    title: `Saúde: Plantas e suas propriedades medicinais`,
    date: dayjs(`2022/10/23`).toDate(),
    startAt:new Date("2022-11-21T09:00:31.820Z"),
    endsAt: new Date("2022-11-21T10:30:31.820Z"),
    vacancies: 27
  },
  {
    activityLocationId:2,
    title: `Dev Games: Introdução a Unreal Engine 5`,
    date: dayjs(`2022/10/23`).toDate(),
    startAt:new Date("2022-11-21T09:45:31.820Z"),
    endsAt: new Date("2022-11-21T12:00:31.820Z"),
    vacancies: 0
  },
  {
    activityLocationId:2,
    title: `Dev Games: Modelando um asset otimizado para games no Blender 3D`,
    date: dayjs(`2022/10/23`).toDate(),
    startAt:new Date("2022-11-21T11:00:31.820Z"),
    endsAt: new Date("2022-11-21T12:30:31.820Z"),
    vacancies: 28
  },
  {
    activityLocationId:3,
    title: `Pets: cuidados e ações preventivas`,
    date: dayjs(`2022/10/23`).toDate(),
    startAt:new Date("2022-11-21T09:00:31.820Z"),
    endsAt: new Date("2022-11-21T10:00:31.820Z"),
    vacancies: 30
  },
  {
    activityLocationId:1,
    title: `LoL: Speedrum do ferro ao challenger jogando de Jax`,
    date: dayjs(`2022/10/24`).toDate(),
    startAt:new Date("2022-11-21T09:00:31.820Z"),
    endsAt: new Date("2022-11-21T10:00:31.820Z"),
    vacancies: 0
  },
  {
    activityLocationId:1,
    title: `Finanças: como economizar para o ano de 2023`,
    date: dayjs(`2022/10/24`).toDate(),
    startAt:new Date("2022-11-21T10:00:31.820Z"),
    endsAt: new Date("2022-11-21T11:00:31.820Z"),
    vacancies: 15
  },
  {
    activityLocationId:2,
    title: `Documentário: o que aconteceu no dia 22 de julho de 2011`,
    date: dayjs(`2022/10/24`).toDate(),
    startAt:new Date("2022-11-21T11:00:31.820Z"),
    endsAt: new Date("2022-11-21T12:00:31.820Z"),
    vacancies: 0
  },
  {
    activityLocationId:3,
    title: `Eletrônica: criando um semáforo com placas arduíno`,
    date: dayjs(`2022/10/24`).toDate(),
    startAt:new Date("2022-11-21T10:30:31.820Z"),
    endsAt: new Date("2022-11-21T11:30:31.820Z"),
    vacancies: 20
  },
  {
    activityLocationId:3,
    title: `Eletrônica: desenvolvendo um irrigador de plantas automatizado`,
    date: dayjs(`2022/10/24`).toDate(),
    startAt:new Date("2022-11-21T09:00:31.820Z"),
    endsAt: new Date("2022-11-21T11:45:31.820Z"),
    vacancies: 20
  },
]

export async function seedActivities() {
  const activities = await prisma.activitie.findFirst();
  if(!activities){
    await seedActivitiesLocations()
    await prisma.activitie.createMany({
      data: activitiesData,
    });
  }
}
