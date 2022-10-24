-- CreateEnum
CREATE TYPE "RoomModalityType" AS ENUM ('Single', 'Double', 'Triple');

-- AlterTable
ALTER TABLE "acommodationTypes" ALTER COLUMN "type" SET DEFAULT E'Single, Double e Triple';

-- AlterTable
ALTER TABLE "rooms" ADD COLUMN     "modalityType" "RoomModalityType" NOT NULL DEFAULT E'Single';
