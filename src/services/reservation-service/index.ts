import * as reservationRepository from "@/repositories/reservation-repository";
import { Ticket } from "@prisma/client";


export async function getTicketModality(): Promise<Ticket[]>{
    const ticketsModality = await reservationRepository.getReservationTicketsModality()
    return ticketsModality
}


