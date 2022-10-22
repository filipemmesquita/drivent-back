import * as hotelRepository from "@/repositories/hotels-repository"


export async function getHotels(){
    const hotels = await hotelRepository.getHotels()
    return hotels
}