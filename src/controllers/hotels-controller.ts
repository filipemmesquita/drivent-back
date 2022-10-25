import { Request, Response } from 'express';
import {getHotels, getHotelsRooms, reservateHotel, getReservationInfos} from "@/services/hotels-service"



export async function getListOfHotels(req: Request, res:Response){
    const hotels = await getHotels()

    res.status(200).send(hotels)
}

export async function getListOfHotelsRooms(req: Request, res:Response){
    const hotelId = Number(req.params.id)

    const hotelsRooms = await getHotelsRooms(hotelId)

    res.status(200).send(hotelsRooms)
}


export async function reservateHotelRoom(req: Request, res:Response){
    const userId = res.locals.userId
    const acommodationId = Number(req.params.id)
  
    
    const reservationData = {userId, acommodationId}

    await reservateHotel(reservationData)

    res.sendStatus(201)
}

export async function getHotelReservationInfos(req: Request, res:Response){
    const userId = res.locals.userId

   const reservationInfos =  await getReservationInfos(userId)

    res.status(200).send(reservationInfos)
}