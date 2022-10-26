/*
  Warnings:

  - You are about to drop the column `email` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `password` on the `User` table. All the data in the column will be lost.
  - Added the required column `loginTypeId` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "User_email_key";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "email",
DROP COLUMN "password",
ADD COLUMN     "loginTypeId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "LoginType" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "LoginType_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthGithub" (
    "id" SERIAL NOT NULL,
    "email" TEXT,
    "githubId" INTEGER NOT NULL,
    "loginTypeId" INTEGER NOT NULL,

    CONSTRAINT "AuthGithub_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthCredential" (
    "id" SERIAL NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "loginTypeId" INTEGER NOT NULL,

    CONSTRAINT "AuthCredential_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AuthCredential_email_key" ON "AuthCredential"("email");

-- AddForeignKey
ALTER TABLE "User" ADD CONSTRAINT "User_loginTypeId_fkey" FOREIGN KEY ("loginTypeId") REFERENCES "LoginType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthGithub" ADD CONSTRAINT "AuthGithub_loginTypeId_fkey" FOREIGN KEY ("loginTypeId") REFERENCES "LoginType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthCredential" ADD CONSTRAINT "AuthCredential_loginTypeId_fkey" FOREIGN KEY ("loginTypeId") REFERENCES "LoginType"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
