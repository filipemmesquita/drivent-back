import { Room } from "@prisma/client"


const hotelsModalities = [
    {id: 1, type: "Single_Double_Triple"},
    {id: 2, type: "Single_Double"},
    {id: 3, type: "Single"}
]


const hotels = [
    {
        id:1,
        name:"Driven Resort",
        imageUrl:"https://i.im.ge/2022/10/22/2PGRv9.Rectangle-8.png",
        acommodationTypeId: 2
    },{
        id:2,
        name:"Driven Palace",
        imageUrl:"https://i.im.ge/2022/10/22/2PGkrM.Rectangle-8-1.png",
        acommodationTypeId: 1
    },{
        id:3,
        name:"Driven World",
        imageUrl:"https://i.im.ge/2022/10/24/2ynTaK.Rectangle-8-2.png",
        acommodationTypeId:3
    }
]


function getRoomModality(limit: number){
    const roomModalityTypes = ["Single","Double", "Triple"]
    let index = Math.floor(Math.random()*roomModalityTypes.length - limit)
    
    return roomModalityTypes[index]
}

function getPadNumber(number: number) {
    return (number.toString().length < 2) ? "0"+number : String(number);
    
}

function generateHotelsRooms(startRoomNumber: number, endRoomNumber: number, hotelId: number, limit: number){
    const rooms: any = []

    for(let i = startRoomNumber; i <= endRoomNumber; i++){
            const randomModality = getRoomModality(limit)
            const roomNumber = getPadNumber(i)
            if(hotelId && hotelId !== undefined){
                const room = {roomNumber, hotelId, modalityType: randomModality}
                rooms.push(room)
            }
    }
    return rooms
}

const drivenResortRooms = generateHotelsRooms(101, 124, 1, 1)
const drivenPalaceRooms = generateHotelsRooms(1, 20, 2, 0)
const drivenWorldRooms = generateHotelsRooms(201, 230, 3, 2)

const rooms = [drivenResortRooms, drivenPalaceRooms, drivenWorldRooms]


export {hotelsModalities, hotels, rooms}