import { Router } from 'express';
import { authenticateToken } from '@/middlewares';
import { getListOfHotels, getListOfHotelsRooms, reservateHotelRoom, getHotelReservationInfos } from '@/controllers/hotels-controller';


const hotelRouter = Router()

hotelRouter.get("/", authenticateToken, getListOfHotels)
hotelRouter.get("/:id/rooms", authenticateToken, getListOfHotelsRooms)
hotelRouter.post("/reservations/rooms/:id", authenticateToken, reservateHotelRoom)
hotelRouter.get("/reservations", authenticateToken, getHotelReservationInfos)
export  {hotelRouter}