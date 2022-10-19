import * as reservationRepository from "@/repositories/reservation-repository";
import { Ticket, Hosting } from "@prisma/client";


export async function getTicketModality(): Promise<Ticket[]>{
    const ticketsModality = await reservationRepository.getReservationTicketsModality()
    return ticketsModality
}

export async function getHostingModality(): Promise<Hosting[]>{
    const hostingsModality = await reservationRepository.getReservationHostingModality()
    return hostingsModality
}



