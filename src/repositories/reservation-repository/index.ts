import { Ticket, Hosting, Reservation } from '@prisma/client';
import { prisma } from '@/config';

export async function getReservationTicketsModality(): Promise<Ticket[]> {
  const ticketsModality = await prisma.ticket.findMany();
  return ticketsModality;
}

export async function getReservationHostingModality(): Promise<Hosting[]> {
  const hostingsModality = await prisma.hosting.findMany();
  return hostingsModality;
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
