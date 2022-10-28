import { Router } from 'express';
import {
  getReservationHostingModality,
  getReservationTicketModality,
  getReservation,
  postTicketReservation,
} from '@/controllers/reservation-controller';
import { authenticateToken, validateBody } from '@/middlewares';
import { createReservationSchema } from '@/schemas/reservation-schemas';

const reservationRouter = Router();

reservationRouter.get('/tickets', getReservationTicketModality);
reservationRouter.get('/hostings', getReservationHostingModality);
reservationRouter.get('/', authenticateToken, getReservation);
reservationRouter.post('/',authenticateToken,validateBody(createReservationSchema),postTicketReservation)
export { reservationRouter };
