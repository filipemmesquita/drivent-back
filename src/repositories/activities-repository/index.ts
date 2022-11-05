import { prisma } from '@/config';
import connection from '@/config/postgre';

async function getActivities(date: string) {
  const { rows: activities } = await connection.query(
    `
    SELECT al.location, JSON_AGG(JSON_BUILD_OBJECT('id', a.id,'duration', EXTRACT(EPOCH FROM a."endsAt"-a."startAt")/3600, 'title', a.title, 'date', TO_CHAR(a.date, 'DD/MM'), 'startsAt', TO_CHAR(a."startAt",'HH:MI'), 'endsAt',TO_CHAR(a."endsAt",'HH:MI'), 'vacancies', a.vacancies)) as activities 
    FROM activities a
    JOIN "activitiesLocations" al
    ON al.id = a."activityLocationId"
    WHERE TO_CHAR(a.date, 'DD/MM')=$1
    GROUP BY al.location
    `,
    [date],
  );
  return activities;
}

async function getActivitiesDays() {
  const days = await prisma.activitie.findMany({
    distinct: ['date'],
    select: {
      date: true,
    },
  });
  return days;
}

async function getSingleActivity(activitieId: number) {
  const activity = await prisma.activitie.findFirst({
    where: {
      id: activitieId,
    },
  });
  return activity;
}

async function getRegistrationStatus(userId: number, activitieId: number) {
  const status = await prisma.usersActivities.findFirst({
    where: {
      userId,
      activitieId,
    },
  });
  return status;
}

async function getUserActivities(userId: number) {
  const activities = await prisma.activitie.findMany({
    where: {
      UsersActivities: {
        some: {
          userId,
        },
      },
    },
  });
  return activities;
}

async function createUsersActivities(userId: number, activitieId: number) {
  const usersActivities = prisma.usersActivities.create({
    data: {
      userId,
      activitieId,
    },
  });
  const updateActivitie = prisma.activitie.update({
    where: {
      id: activitieId,
    },
    data: {
      vacancies: { decrement: 1 },
    },
  });
  await prisma.$transaction([usersActivities, updateActivitie]);
}

async function deleteUsersActivities(userId: number, activitieId: number) {
  const usersActivities = prisma.usersActivities.deleteMany({
    where: {
      userId,
      activitieId,
    },
  });
  const updateActivitie = prisma.activitie.update({
    where: {
      id: activitieId,
    },
    data: {
      vacancies: { increment: 1 },
    },
  });
  await prisma.$transaction([usersActivities, updateActivitie]);
}

export {
  getActivities,
  getActivitiesDays,
  createUsersActivities,
  deleteUsersActivities,
  getSingleActivity,
  getUserActivities,
  getRegistrationStatus
};
