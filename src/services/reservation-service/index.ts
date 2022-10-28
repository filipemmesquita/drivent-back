import reservationRepository, { CreateReservationParams } from '@/repositories/reservation-repository';
import { Ticket, Hosting, Reservation } from '@prisma/client';
import { duplicatedUserIdError, invalidHostingModality, invalidTicketModality, invalidTotalPrice } from './errors';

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

export async function createTicketReservation(data: CreateReservationParams): Promise<Reservation> {
  const ticket = await validateTicketModality(data.ticketId);
  const hosting = await validateHostingModality(data.hostingId);
  await validatePrice(ticket.price, hosting.price, data.totalPrice);

  await validateUniqueUserIdOrFail(data.userId);
  return reservationRepository.create(data);
}

async function validateTicketModality(ticketId: number) {
  const ticket = await reservationRepository.getTicketById(ticketId);
  if (!ticket) {
    throw invalidTicketModality();
  }
  return ticket;
}
async function validateHostingModality(hostingId: number) {
  const hosting = await reservationRepository.getHostingById(hostingId);
  if (!hosting) {
    throw invalidHostingModality();
  }
  return hosting;
}
async function validatePrice(ticketPrice: number, hostingPrice: number, totalPrice: number) {
  if (Number(ticketPrice) + Number(hostingPrice) !== Number(totalPrice)) {
    throw invalidTotalPrice();
  }
}

async function validateUniqueUserIdOrFail(userId: number) {
  const userWithSameUserId = await reservationRepository.getReservationByUserId(userId);
  if (userWithSameUserId) {
    throw duplicatedUserIdError();
  }
}
