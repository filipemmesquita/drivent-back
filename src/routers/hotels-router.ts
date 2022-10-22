import { Router } from 'express';
import { authenticateToken } from '@/middlewares';
import { getListOfHotels } from '@/controllers/hotels-controller';


const hotelRouter = Router()

hotelRouter.get("/", authenticateToken, getListOfHotels)

export  {hotelRouter}