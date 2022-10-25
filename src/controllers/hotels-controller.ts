import { Request, Response } from 'express';
import {getHotels, getHotelsRooms, reservateHotel} from "@/services/hotels-service"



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
    const roomId = Number(req.params.id)
    const {hotelId, acommodationId} = req.body
    
    const reservationData = {userId, hotelId, roomId}

    await reservateHotel(reservationData, acommodationId)

    res.sendStatus(201)
}