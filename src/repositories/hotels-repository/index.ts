import { HotelReservation } from '@prisma/client';
import { prisma } from '@/config';
import connection from '@/config/postgre';

export type HotelReservationDataType = Omit<HotelReservation, 'id' | 'createdAt' | 'updatedAt'>;

export async function getHotels() {
  const { rows: hotels } = await connection.query(`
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
    `);

  return hotels;
}

export async function getHotelsRooms(hotelId: number) {
  const { rows: hotelsRooms } = await connection.query(
    `
    SELECT r.id, r."modalityType", r."roomNumber", JSON_AGG(JSON_BUILD_OBJECT('acommodationId',a.id, 'ocupped', a."isOcupped")) as acommodations 
    FROM hotels h
    JOIN rooms r
    ON h.id = r."hotelId"
    JOIN acommodations a
    ON a."roomId" = r.id
    WHERE h.id = $1
    GROUP BY r."roomNumber", r.id, r."modalityType"
    ORDER BY r."roomNumber" ASC
    `,
    [hotelId],
  );

  return hotelsRooms;
}

export async function reservateHotel(reservationData: HotelReservationDataType) {
  const { userId, acommodationId } = reservationData;

  const hotelReservationDB = await prisma.hotelReservation.findFirst({ where: {userId} });
  
  if (hotelReservationDB) {
    const previousAcommodationId = hotelReservationDB.acommodationId;
    await prisma.acommodation.update({ where: { id: previousAcommodationId }, data: { isOcupped: false } });

    await prisma.hotelReservation.update({ where: { id: hotelReservationDB.id }, data: { acommodationId } });
    await prisma.acommodation.update({ where: { id: acommodationId }, data: { isOcupped: true } });
  } else {
    await prisma.hotelReservation.create({ data: { ...reservationData } });
    await prisma.acommodation.update({ where: { id: acommodationId }, data: { isOcupped: true } });
  }
}

export async function getReservationInfos(userId: number) {
  const { roomId } = await getRoomId(userId);

  if (roomId) {
    const { rows: reservationInfos } = await connection.query(
      `
  SELECT h."imageUrl", h.name, r."roomNumber", r."modalityType", 
  (SELECT COUNT(a."isOcupped") FROM acommodations a
  JOIN rooms r
  ON a."roomId" = r.id
  WHERE r.id = $1 AND a."isOcupped" = true) as "confirmedPeoples"
  FROM "hotelReservations" hr
  JOIN acommodations a
  ON a.id = hr."acommodationId"
  JOIN rooms r
  ON r.id = a."roomId"
  JOIN hotels h
  ON h.id = r."hotelId"
  WHERE hr."userId" = $2
  `,
      [roomId, userId],
    );

    const absoluteOcuppedTotalValue = reservationInfos[0].confirmedPeoples - 1;

    return { ...reservationInfos[0], confirmedPeoples: absoluteOcuppedTotalValue };
  } else {
    return [];
  }
}

async function getRoomId(userId: number) {
  const { rows: room } = await connection.query(
    `
  SELECT r."id" as "roomId" FROM "hotelReservations" hr
  JOIN acommodations a
  ON hr."acommodationId" = a.id
  JOIN rooms r
  ON r.id = a."roomId"
  WHERE hr."userId" = $1`,
    [userId],
  );


  if (room.length > 0) {
    return room[0];
  } else {
    return { roomId: false };
  }
}
