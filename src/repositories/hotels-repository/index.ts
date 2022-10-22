import { prisma } from '@/config';
import connection from '@/config/postgre';


export async function getHotels(){
    const {rows: hotels} = await connection.query(`
    SELECT * FROM hotels h
    JOIN "acommodationTypes" at
    ON at.id = h."acommodationTypeId"
    
    
    `)
    return hotels
}