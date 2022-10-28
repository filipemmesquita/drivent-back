import { CreateReservationParams } from '@/repositories/reservation-repository';
import Joi from 'joi';

export const createReservationSchema = Joi.object<CreateReservationSchemaParams>({
  ticketId: Joi.number().min(1).max(2).required(),
  hostingId: Joi.number().min(1).max(2).required(),
  totalPrice:Joi.number().min(0).required(),
});
export type CreateReservationSchemaParams = Omit<CreateReservationParams, 'userId'>;
