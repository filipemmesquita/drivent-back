/*
  Warnings:

  - Changed the type of `endsAt` on the `activities` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "activities" DROP COLUMN "endsAt",
ADD COLUMN     "endsAt" INTEGER NOT NULL,
ALTER COLUMN "title" SET DATA TYPE TEXT;
