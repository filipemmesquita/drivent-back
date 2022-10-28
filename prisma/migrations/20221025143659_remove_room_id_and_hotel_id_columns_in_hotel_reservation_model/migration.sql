/*
  Warnings:

  - You are about to drop the column `hotelId` on the `hotelReservations` table. All the data in the column will be lost.
  - You are about to drop the column `roomId` on the `hotelReservations` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "hotelReservations" DROP CONSTRAINT "hotelReservations_hotelId_fkey";

-- DropForeignKey
ALTER TABLE "hotelReservations" DROP CONSTRAINT "hotelReservations_roomId_fkey";

-- AlterTable
ALTER TABLE "hotelReservations" DROP COLUMN "hotelId",
DROP COLUMN "roomId";
