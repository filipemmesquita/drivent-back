/*
  Warnings:

  - You are about to drop the column `acommodationType` on the `hotels` table. All the data in the column will be lost.
  - Added the required column `acommodationTypeId` to the `hotels` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "hotels" DROP CONSTRAINT "hotels_acommodationType_fkey";

-- AlterTable
ALTER TABLE "hotels" DROP COLUMN "acommodationType",
ADD COLUMN     "acommodationTypeId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "hotels" ADD CONSTRAINT "hotels_acommodationTypeId_fkey" FOREIGN KEY ("acommodationTypeId") REFERENCES "acommodationTypes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
