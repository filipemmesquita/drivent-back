import connection from '@/config/postgre';


export async function getHotels(){
    const {rows: hotels} = await connection.query(`
    SELECT h.id, COUNT(a."isOcupped") as "availableVacancies", h.name, h."imageUrl", at.type 
    FROM hotels h
    JOIN rooms r
    ON r."hotelId" = h.id
    LEFT JOIN acommodations a
    ON a."roomId" = r.id
    LEFT JOIN "acommodationTypes" at
    ON at.id = h."acommodationTypeId"
    WHERE a."isOcupped" = false
    GROUP BY h.id, at.type, a."isOcupped"
    ORDER BY id ASC
    `)

    return hotels
}

export async function getHotelsRooms(hotelId: number){
    const {rows: hotelsRooms} = await connection.query(`
    SELECT r.id, r."roomNumber",JSON_AGG(JSON_BUILD_OBJECT('acommodationId',a.id, 'ocupped', a."isOcupped", 'modality', r."modalityType" )) as acommodations 
    FROM hotels h
    JOIN rooms r
    ON h.id = r."hotelId"
    JOIN acommodations a
    ON a."roomId" = r.id
    WHERE h.id = $1
    GROUP BY r."roomNumber", r.id
    ORDER BY r."roomNumber" ASC
    `,[hotelId]
    )

    return hotelsRooms
}