/*
  Warnings:

  - A unique constraint covering the columns `[userId,activitieId]` on the table `usersActivities` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "usersActivities_userId_activitieId_key" ON "usersActivities"("userId", "activitieId");
