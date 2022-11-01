/*
  Warnings:

  - You are about to drop the `ActivityLocation` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "activities" DROP CONSTRAINT "activities_activityLocationId_fkey";

-- DropTable
DROP TABLE "ActivityLocation";

-- CreateTable
CREATE TABLE "activitiesLocations" (
    "id" SERIAL NOT NULL,
    "location" "ActivityLocationType" NOT NULL,

    CONSTRAINT "activitiesLocations_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "activities" ADD CONSTRAINT "activities_activityLocationId_fkey" FOREIGN KEY ("activityLocationId") REFERENCES "activitiesLocations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
