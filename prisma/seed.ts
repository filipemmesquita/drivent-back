import { PrismaClient, TicketModality, HostingModality } from '@prisma/client';
import { seedHotelsModality, seedHotels, seedRooms, generateAcommodations } from './seedFunctions';
import dayjs from 'dayjs';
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

  await seedHotelsModality();

  const tickets = [
    { modality: 'Presencial', price: 250 },
    { modality: 'Online', price: 100 },
  ];

  for (const ticket of tickets) {
    const modality: TicketModality | any = ticket.modality;
    const ticketDB = await prisma.ticket.findFirst({ where: { modality } });
    for (const ticket of tickets) {
      const modality: TicketModality | any = ticket.modality;
      const ticketDB = await prisma.ticket.findFirst({ where: { modality } });

      if (!ticketDB) {
        await prisma.ticket.create({
          data: {
            modality,
            price: ticket.price,
          },
        });
      }
    }

    const hostings = [
      { modality: 'Sem_Hotel', price: 0 },
      { modality: 'Com_Hotel', price: 350 },
    ];
    for (const hosting of hostings) {
      const modality: HostingModality | any = hosting.modality;
      const hostingDB = await prisma.hosting.findFirst({ where: { modality } });

      if (!hostingDB) {
        await prisma.hosting.create({
          data: {
            modality,
            price: hosting.price,
          },
        });
      }
    }

    await seedHotels();
    await seedRooms();
    await generateAcommodations();
    await seedActivities();

    console.log({ event });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
