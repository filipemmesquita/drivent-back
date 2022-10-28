import * as reservationRepository from '@/repositories/reservation-repository';
import { Ticket, Hosting, Reservation } from '@prisma/client';

export async function getTicketModality(): Promise<Ticket[]> {
  const ticketsModality = await reservationRepository.getReservationTicketsModality();
  return ticketsModality;
}

export async function getHostingModality(): Promise<Hosting[]> {
  const hostingsModality = await reservationRepository.getReservationHostingModality();
  return hostingsModality;
}

export async function getReservationByUserId(userId: number) {
  const reservation = await reservationRepository.getReservationByUserId(userId);
  return reservation;
}
