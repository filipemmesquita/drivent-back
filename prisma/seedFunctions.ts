import { PrismaClient, Hotel, Room } from "@prisma/client";
import { hotels, rooms, hotelsModalities } from "./seedData";
import connection from "../src/config/postgre"
const prisma = new PrismaClient()


type HotelDataType = Omit<Hotel, "createdAt" | "updatedAt">

export async function seedHotelsModality(){
    const modalityDB = await prisma.acommodationType.findFirst()
    if(!modalityDB){
        for(let modality of hotelsModalities){
            const newModality: any = {...modality}
            await prisma.acommodationType.create({data: newModality})
        }
    }
}

export async function seedHotels(){
    const hotelDB = await prisma.hotel.findFirst()
    if(!hotelDB){
        hotels.map(async (hotel: HotelDataType) => {
            const {id, name, imageUrl, acommodationTypeId} = hotel
            await connection.query(`INSERT INTO hotels (id, name, "imageUrl", "acommodationTypeId")
            VALUES ($1, $2, $3, $4)    
            `,[id, name, imageUrl, acommodationTypeId])
        })
    }
}

export async function seedRooms(){
    const roomDB = await prisma.room.findFirst()
    if(!roomDB){
        for(let hotelRooms of rooms){
            for(let room of hotelRooms){
                if(room.modalityType !== undefined){
                    const {roomNumber, hotelId, modalityType} = room
                    await connection.query(`
                    INSERT INTO rooms ("roomNumber", "hotelId", "modalityType") 
                    VALUES ($1, $2, $3)`,[roomNumber, hotelId, modalityType])
                }
            }
        }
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

