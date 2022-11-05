import { PrismaClient, Hotel, AcommodationType } from '@prisma/client';
const prisma = new PrismaClient();

type AcommodationTypeDataType = Omit<AcommodationType, 'createdAt' | 'updatedAt'>;
type HotelDataType = Omit<Hotel, 'createdAt' | 'updatedAt'>;

const hotelsModalities: AcommodationTypeDataType[] = [
  { id: 1, type: 'Single_Double_Triple' },
  { id: 2, type: 'Single_Double' },
  { id: 3, type: 'Single' },
];

const hotels: HotelDataType[] = [
  {
    id: 1,
    name: 'Driven Resort',
    imageUrl: 'https://i.im.ge/2022/10/22/2PGRv9.Rectangle-8.png',
    acommodationTypeId: 2,
  },
  {
    id: 2,
    name: 'Driven Palace',
    imageUrl: 'https://i.im.ge/2022/10/22/2PGkrM.Rectangle-8-1.png',
    acommodationTypeId: 1,
  },
  {
    id: 3,
    name: 'Driven World',
    imageUrl: 'https://i.im.ge/2022/10/24/2ynTaK.Rectangle-8-2.png',
    acommodationTypeId: 3,
  },
];


export async function seedHotels() {
  const hotelDB = await prisma.hotel.findFirst();
  if (!hotelDB) {
    await prisma.acommodationType.createMany({ data: hotelsModalities });
    await prisma.hotel.createMany({ data: hotels });
  }
}
