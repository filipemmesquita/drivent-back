import * as hotelRepository from "@/repositories/hotels-repository"

export async function getHotels(){
    const hotels = await hotelRepository.getHotels()
    return hotels
}

export async function getHotelsRooms(hotelId: number){
    const hotelsRooms = await hotelRepository.getHotelsRooms(hotelId)
    return hotelsRooms
}

export async function reservateHotel(reservationData: hotelRepository.HotelReservationDataType, acommodationId: number){
    await hotelRepository.reservateHotel(reservationData, acommodationId)
}