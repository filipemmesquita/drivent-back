import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient()

function getRoomModality(limit: number) {
    const roomModalityTypes = ['Single', 'Double', 'Triple'];
    let index = Math.floor(Math.random() * roomModalityTypes.length - limit);
  
    return roomModalityTypes[index];
  }
  
  function getPadNumber(number: number) {
    return number.toString().length < 2 ? '0' + number : String(number);
  }
  
  function generateHotelsRooms(startRoomNumber: number, endRoomNumber: number, hotelId: number, limit: number) {
    const rooms: any = [];
  
    for (let i = startRoomNumber; i <= endRoomNumber; i++) {
      const randomModality = getRoomModality(limit);
      const roomNumber = getPadNumber(i);
      if (hotelId && hotelId !== undefined) {
        const room = { roomNumber, hotelId, modalityType: randomModality };
        rooms.push(room);
      }
    }
    return rooms;
  }
  
  const drivenResortRooms = generateHotelsRooms(101, 124, 1, 1);
  const drivenPalaceRooms = generateHotelsRooms(1, 20, 2, 0);
  const drivenWorldRooms = generateHotelsRooms(201, 230, 3, 2);
  
  const hotelRooms = [drivenResortRooms, drivenPalaceRooms, drivenWorldRooms];
  
  export async function seedRooms(){
      const rooms =  await prisma.room.findFirst()
      if(!rooms){
        for(let rooms of hotelRooms){
            await prisma.room.createMany({data: rooms})
        }
      }
  }