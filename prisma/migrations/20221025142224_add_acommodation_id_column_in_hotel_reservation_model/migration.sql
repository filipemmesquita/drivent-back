/*
  Warnings:

  - Added the required column `acommodationId` to the `hotelReservations` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "hotelReservations_userId_key";

-- AlterTable
ALTER TABLE "hotelReservations" ADD COLUMN     "acommodationId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "hotelReservations" ADD CONSTRAINT "hotelReservations_acommodationId_fkey" FOREIGN KEY ("acommodationId") REFERENCES "acommodations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
