/*
  Warnings:

  - Added the required column `activityLocationId` to the `activities` table without a default value. This is not possible if the table is not empty.
  - Added the required column `endsAt` to the `activities` table without a default value. This is not possible if the table is not empty.
  - Added the required column `startAt` to the `activities` table without a default value. This is not possible if the table is not empty.
  - Added the required column `vacancies` to the `activities` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ActivityLocationType" AS ENUM ('Auditório Principal', 'Auditório Lateral', 'Sala de Workshop');

-- AlterTable
ALTER TABLE "activities" ADD COLUMN     "activityLocationId" INTEGER NOT NULL,
ADD COLUMN     "endsAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "startAt" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "vacancies" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "ActivityLocation" (
    "id" SERIAL NOT NULL,
    "location" "ActivityLocationType" NOT NULL,

    CONSTRAINT "ActivityLocation_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "activities" ADD CONSTRAINT "activities_activityLocationId_fkey" FOREIGN KEY ("activityLocationId") REFERENCES "ActivityLocation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
