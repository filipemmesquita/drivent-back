import { Request, Response } from 'express';
import {getHotels} from "@/services/hotels-service"



export async function getListOfHotels(req: Request, res:Response){
    const hotels = await getHotels()

    res.status(200).send(hotels)
}