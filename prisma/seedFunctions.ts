import { PrismaClient, Hotel, Room, AcommodationType } from "@prisma/client";
const prisma = new PrismaClient()
import { hotels, rooms, acommodationsTypes } from "./seedData";

type AcommodationDataType = Omit<AcommodationType, "createdAt" | "updatedAt">
type HotelDataType = Omit<Hotel, "createdAt" | "updatedAt">
type RoomDataType = Omit<Room, "id" | "createdAt" | "updatedAt">

export async function seedAcommodationModalityTypes(){
    const modalityDB = await prisma.acommodationType.findFirst()
    if(!modalityDB){
        acommodationsTypes.map(async (modality: AcommodationDataType | any) => {
            await prisma.acommodationType.create({data:modality})
        })
    }
}

export async function seedHotels(){
    const hotelDB = await prisma.hotel.findFirst()
    if(!hotelDB){
        hotels.map(async(hotel: HotelDataType) => {
            await prisma.hotel.create({data: hotel})
        })
    }
}

export async function seedRooms(){
    const roomDB = await prisma.room.findFirst()
    if(!roomDB){
        rooms.map(hotelRooms => {
            hotelRooms.map(async (room: RoomDataType) => {
                await prisma.room.create({data: room})
            })
        })
    }
}

function getAcommodationModality(modality: string){
    switch(modality){
        case "Single": return 1
        case "Double": return 2
        case "Triple": return 3
    }
}

export async function generateAcommodations(){
   const acommodationDB = await prisma.acommodation.findFirst()
   if(!acommodationDB){
    const acommodationOccupationStates = [false, true, "full"]
    const rooms = await prisma.room.findMany()
    for(let room of rooms){
        const numOfAcommodations: number | any = getAcommodationModality(room.modalityType)
        const randomStateIndex = Math.floor(Math.random()*acommodationOccupationStates.length)
        const randomSate = acommodationOccupationStates[randomStateIndex]
        if(randomSate === "full"){
            for(let i = 0; i < numOfAcommodations; i++){
                const acommodation = {isOcupped:true, roomId: room.id}
                await prisma.acommodation.create({data: acommodation})
            }
        }else{
            for(let i = 0; i < numOfAcommodations; i++){
                const newStateIndex = Math.floor(Math.random()*acommodationOccupationStates.length)
                const newRandomState = acommodationOccupationStates[newStateIndex]
                if(newRandomState !== "full"){
                    const acommodation: any = {isOcupped:newRandomState, roomId: room.id}
                    await prisma.acommodation.create({data: acommodation})
                }
            }
        } 
    }
   }
}

