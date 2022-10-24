import { Request, Response } from 'express';
import {getHotels, getHotelsRooms} from "@/services/hotels-service"



export async function getListOfHotels(req: Request, res:Response){
    const hotels = await getHotels()

    res.status(200).send(hotels)
}

export async function getListOfHotelsRooms(req: Request, res:Response){
    const hotelId = Number(req.params.id)

    const hotelsRooms = await getHotelsRooms(hotelId)

    res.status(200).send(hotelsRooms)
}