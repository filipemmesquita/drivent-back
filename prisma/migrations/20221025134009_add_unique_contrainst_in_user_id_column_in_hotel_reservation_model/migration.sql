/*
  Warnings:

  - A unique constraint covering the columns `[userId]` on the table `hotelReservations` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "hotelReservations_userId_key" ON "hotelReservations"("userId");
