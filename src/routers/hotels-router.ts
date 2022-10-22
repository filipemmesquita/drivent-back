import { Router } from 'express';
import { authenticateToken } from '@/middlewares';
import { getListOfHotels, getListOfHotelsRooms } from '@/controllers/hotels-controller';


const hotelRouter = Router()

hotelRouter.get("/", authenticateToken, getListOfHotels)
hotelRouter.get("/:id/rooms", authenticateToken, getListOfHotelsRooms)

export  {hotelRouter}