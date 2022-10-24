import { PrismaClient, Hotel, Room } from "@prisma/client";
const prisma = new PrismaClient()
import { hotels, rooms } from "./seedData";

type HotelDataType = Omit<Hotel, "id" | "createdAt" | "updatedAt">
type RoomDataType = Omit<Room, "id" | "createdAt" | "updatedAt">

export async function seedHotels(){
    const hotelDB = await prisma.hotel.findFirst()
    if(!hotelDB){
        hotels.map(async (hotel: HotelDataType) => {
            await prisma.hotel.create({data: hotel})
        })
    }
}

export async function seedRoms(){
    const roomDB = await prisma.room.findFirst()
    if(!roomDB){
        rooms.map(hotelRooms => {
            hotelRooms.map(async (room: RoomDataType) => {
                await prisma.room.create({data: room})
            })
        })
    }
}

