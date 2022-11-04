-- CreateTable
CREATE TABLE "usersActivities" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "activitieId" INTEGER NOT NULL,

    CONSTRAINT "usersActivities_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "usersActivities" ADD CONSTRAINT "usersActivities_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usersActivities" ADD CONSTRAINT "usersActivities_activitieId_fkey" FOREIGN KEY ("activitieId") REFERENCES "activities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
