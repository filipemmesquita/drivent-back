import { Ticket } from '@prisma/client';
import { prisma } from '@/config';

export async function getReservationTicketsModality(): Promise<Ticket[]> {
   const ticketsModality =  await prisma.ticket.findMany()
   return ticketsModality
}

