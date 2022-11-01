import { PrismaClient } from '@prisma/client';
import {seedAcommodations } from './seedAcommodations';
import dayjs from 'dayjs';
import { seedHotels } from './seedHotels';
import { seedRooms } from './seedRooms';
import { seedTickets, seedHostings } from './seedHostings';
import { seedActivities } from './seedActivitie';

const prisma = new PrismaClient();

async function main() {
  let event = await prisma.event.findFirst();
  if (!event) {
    event = await prisma.event.create({
      data: {
        title: 'Driven.t',
        logoImageUrl: 'https://files.driveneducation.com.br/images/logo-rounded.png',
        backgroundImageUrl: 'linear-gradient(to right, #FA4098, #FFD77F)',
        startsAt: dayjs().toDate(),
        endsAt: dayjs().add(21, 'days').toDate(),
      },
    });
  }
    await seedTickets()
    await seedHostings()
    await seedHotels();
    await seedRooms();
    await seedAcommodations();
    await seedActivities();

    console.log({ event });
  
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
