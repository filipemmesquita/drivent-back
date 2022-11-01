/*
  Warnings:

  - Changed the type of `title` on the `activities` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `startAt` on the `activities` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "activities" DROP COLUMN "title",
ADD COLUMN     "title" INTEGER NOT NULL,
ALTER COLUMN "endsAt" SET DATA TYPE TEXT,
DROP COLUMN "startAt",
ADD COLUMN     "startAt" INTEGER NOT NULL;
