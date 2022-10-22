import { Router } from 'express';
import {getReservationHostingModality, getReservationTicketModality}from '@/controllers/reservation-controller';

const reservationRouter = Router();

reservationRouter.get('/tickets', getReservationTicketModality);
reservationRouter.get('/hostings', getReservationHostingModality);
export { reservationRouter };
