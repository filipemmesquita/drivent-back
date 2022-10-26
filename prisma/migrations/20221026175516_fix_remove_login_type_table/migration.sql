/*
  Warnings:

  - You are about to drop the column `loginTypeId` on the `AuthCredential` table. All the data in the column will be lost.
  - You are about to drop the column `loginTypeId` on the `AuthGithub` table. All the data in the column will be lost.
  - You are about to drop the column `loginTypeId` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `LoginType` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `userId` to the `AuthCredential` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `AuthGithub` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "AuthCredential" DROP CONSTRAINT "AuthCredential_loginTypeId_fkey";

-- DropForeignKey
ALTER TABLE "AuthGithub" DROP CONSTRAINT "AuthGithub_loginTypeId_fkey";

-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_loginTypeId_fkey";

-- AlterTable
ALTER TABLE "AuthCredential" DROP COLUMN "loginTypeId",
ADD COLUMN     "userId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "AuthGithub" DROP COLUMN "loginTypeId",
ADD COLUMN     "userId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "loginTypeId";

-- DropTable
DROP TABLE "LoginType";

-- AddForeignKey
ALTER TABLE "AuthGithub" ADD CONSTRAINT "AuthGithub_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthCredential" ADD CONSTRAINT "AuthCredential_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
