import { Router } from 'express';
import {
  getReservationHostingModality,
  getReservationTicketModality,
  getReservation,
} from '@/controllers/reservation-controller';
import { authenticateToken } from '@/middlewares';

const reservationRouter = Router();

reservationRouter.get('/tickets', getReservationTicketModality);
reservationRouter.get('/hostings', getReservationHostingModality);
reservationRouter.get('/', authenticateToken, getReservation);
export { reservationRouter };
