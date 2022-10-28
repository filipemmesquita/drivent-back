import { Ticket, Hosting, Reservation } from '@prisma/client';
import { prisma } from '@/config';

export async function getReservationTicketsModality(): Promise<Ticket[]> {
  const ticketsModality = await prisma.ticket.findMany();
  return ticketsModality;
}

export async function getTicketById(ticketId: number): Promise<Ticket> {
  const ticket = await prisma.ticket.findFirst({
    where: { id: ticketId },
  });
  return ticket;
}

export async function getReservationHostingModality(): Promise<Hosting[]> {
  const hostingsModality = await prisma.hosting.findMany();
  return hostingsModality;
}
export async function getHostingById(hostingId: number): Promise<Hosting> {
  const hosting = await prisma.hosting.findFirst({
    where: { id: hostingId },
  });
  return hosting;
}
export async function getReservationByUserId(userId: number) {
  const reservation = await prisma.reservation.findFirst({
    select: {
      Hosting: {
        select: {
          modality: true,
        },  
      },
      Ticket: {
        select: {
          modality: true,
        },
      },
      totalPrice: true,
    },
    where: {
      userId,
    },
  });
  return reservation;
}

export async function create(data: CreateReservationParams) {
  return prisma.reservation.create({
    data,
  });
}

export type CreateReservationParams = Omit<Reservation, 'id' | 'createdAt' | 'updatedAt'>;

const reservationRepository = {
  getReservationByUserId,
  getReservationHostingModality,
  getHostingById,
  getReservationTicketsModality,
  getTicketById,
  create,
};

export default reservationRepository;
