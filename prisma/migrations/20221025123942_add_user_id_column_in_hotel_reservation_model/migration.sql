/*
  Warnings:

  - Added the required column `userId` to the `hotelReservations` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "hotelReservations" ADD COLUMN     "userId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "hotelReservations" ADD CONSTRAINT "hotelReservations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
