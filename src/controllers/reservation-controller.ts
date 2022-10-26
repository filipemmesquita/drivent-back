import { Request, Response } from 'express';
import * as reservationService from '@/services/reservation-service';

export async function getReservationTicketModality(req: Request, res: Response) {
  const ticketsModality = await reservationService.getTicketModality();

  res.status(200).send(ticketsModality);
}

export async function getReservationHostingModality(req: Request, res: Response) {
  const hostingsModality = await reservationService.getHostingModality();

  res.status(200).send(hostingsModality);
}

export async function getReservation(req: Request, res: Response) {
  const userId = res.locals.userId;
  const reservation = await reservationService.getReservationByUserId(userId);

  res.status(200).send(reservation);
}
