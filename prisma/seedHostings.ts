import { PrismaClient, Ticket, Hosting } from '@prisma/client';
const prisma = new PrismaClient();

type TicketDataType = Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>;
type HostingDataType = Omit<Hosting, 'id' | 'createdAt' | 'updatedAt'>;

const tickets: TicketDataType[] = [
  { modality: 'Presencial', price: 250 },
  { modality: 'Online', price: 100 },
];

const hostings: HostingDataType[] = [
  { modality: 'Sem_Hotel', price: 0 },
  { modality: 'Com_Hotel', price: 350 },
];

async function seedTickets() {
  const ticketOnDB = await prisma.ticket.findFirst();
  if (!ticketOnDB) {
    await prisma.ticket.createMany({ data: tickets });
  }
}

async function seedHostings() {
  const hostingOnDB = await prisma.hosting.findFirst();
  if (!hostingOnDB) {
    await prisma.hosting.createMany({ data: hostings });
  }
}

export { seedTickets, seedHostings };
