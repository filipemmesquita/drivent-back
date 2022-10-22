import connection from '@/config/postgre';


export async function getHotels(){
    const {rows: hotels} = await connection.query(`
    SELECT * FROM hotels h
    JOIN "acommodationTypes" at
    ON at.id = h."acommodationTypeId"
    `)

    return hotels
}

export async function getHotelsRooms(hotelId: number){
    console.log(hotelId)
    const {rows: hotelsRooms} = await connection.query(`
    SELECT r."roomNumber",JSON_AGG(JSON_BUILD_OBJECT('acommodationId',a.id, 'ocupped', a."isOcupped")) as acommodations 
    FROM hotels h
    JOIN rooms r
    ON h.id = r."hotelId"
    JOIN acommodations a
    ON a."roomId" = r.id
    WHERE h.id = $1
    GROUP BY r."roomNumber"
    `,[hotelId]
    )

    return hotelsRooms
}