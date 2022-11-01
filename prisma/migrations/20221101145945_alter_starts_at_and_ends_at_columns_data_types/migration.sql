/*
  Warnings:

  - The `startAt` column on the `activities` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `endsAt` column on the `activities` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "activities" DROP COLUMN "startAt",
ADD COLUMN     "startAt" TIME(0),
DROP COLUMN "endsAt",
ADD COLUMN     "endsAt" TIME(0);
