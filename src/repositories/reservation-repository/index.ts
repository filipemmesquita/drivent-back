import { Ticket, Hosting } from '@prisma/client';
import { prisma } from '@/config';

export async function getReservationTicketsModality(): Promise<Ticket[]> {
   const ticketsModality =  await prisma.ticket.findMany()
   return ticketsModality
}

export async function getReservationHostingModality(): Promise<Hosting[]> {
   const hostingsModality =  await prisma.hosting.findMany()
   return hostingsModality
}

