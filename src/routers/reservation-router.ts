import { Router } from "express";
import * as reservationController from "@/controllers/reservation-controller";

const reservationRouter = Router()

reservationRouter.get('/tickets', reservationController.getReservationTicketModality)

export {reservationRouter}