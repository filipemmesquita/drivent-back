import { Request, Response } from 'express';
import * as reservationService from '@/services/reservation-service'


export async function getReservationTicketModality(req: Request, res: Response){
        
    const ticketsModality = await reservationService.getTicketModality()

    res.status(200).send(ticketsModality)
}