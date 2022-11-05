-- DropForeignKey
ALTER TABLE "AuthGithub" DROP CONSTRAINT "AuthGithub_userId_fkey";

-- DropForeignKey
ALTER TABLE "Enrollment" DROP CONSTRAINT "Enrollment_userId_fkey";

-- DropForeignKey
ALTER TABLE "Session" DROP CONSTRAINT "Session_userId_fkey";

-- DropForeignKey
ALTER TABLE "hotelReservations" DROP CONSTRAINT "hotelReservations_acommodationId_fkey";

-- DropForeignKey
ALTER TABLE "hotelReservations" DROP CONSTRAINT "hotelReservations_userId_fkey";

-- DropForeignKey
ALTER TABLE "reservations" DROP CONSTRAINT "reservations_userId_fkey";

-- DropForeignKey
ALTER TABLE "usersActivities" DROP CONSTRAINT "usersActivities_activitieId_fkey";

-- DropForeignKey
ALTER TABLE "usersActivities" DROP CONSTRAINT "usersActivities_userId_fkey";

-- AddForeignKey
ALTER TABLE "AuthGithub" ADD CONSTRAINT "AuthGithub_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Enrollment" ADD CONSTRAINT "Enrollment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hotelReservations" ADD CONSTRAINT "hotelReservations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "hotelReservations" ADD CONSTRAINT "hotelReservations_acommodationId_fkey" FOREIGN KEY ("acommodationId") REFERENCES "acommodations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usersActivities" ADD CONSTRAINT "usersActivities_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "usersActivities" ADD CONSTRAINT "usersActivities_activitieId_fkey" FOREIGN KEY ("activitieId") REFERENCES "activities"("id") ON DELETE CASCADE ON UPDATE CASCADE;
