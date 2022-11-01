import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

function getAcommodationModality(modality: string) {
  switch (modality) {
    case 'Single':
      return 1;
    case 'Double':
      return 2;
    case 'Triple':
      return 3;
  }
}

export async function seedAcommodations() {
  const acommodationDB = await prisma.acommodation.findFirst();
  if (!acommodationDB) {
    const acommodationOccupationStates = [false, true, 'full'];
    const rooms = await prisma.room.findMany();
    for (let room of rooms) {
      const numOfAcommodations: number | any = getAcommodationModality(room.modalityType);
      const randomStateIndex = Math.floor(Math.random() * acommodationOccupationStates.length);
      const randomSate = acommodationOccupationStates[randomStateIndex];
      if (randomSate === 'full') {
        for (let i = 0; i < numOfAcommodations; i++) {
          const acommodation = { isOcupped: true, roomId: room.id };
          await prisma.acommodation.create({ data: acommodation });
        }
      } else {
        for (let i = 0; i < numOfAcommodations; i++) {
          const newStateIndex = Math.floor(Math.random() * acommodationOccupationStates.length);
          const newRandomState = acommodationOccupationStates[newStateIndex];
          if (newRandomState !== 'full') {
            const acommodation: any = { isOcupped: newRandomState, roomId: room.id };
            await prisma.acommodation.create({ data: acommodation });
          }
        }
      }
    }
  }
}
