/*
  Warnings:

  - A unique constraint covering the columns `[email]` on the table `AuthGithub` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[githubId]` on the table `AuthGithub` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `LoginType` will be added. If there are existing duplicate values, this will fail.
  - Made the column `email` on table `AuthGithub` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "AuthGithub" ALTER COLUMN "email" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "AuthGithub_email_key" ON "AuthGithub"("email");

-- CreateIndex
CREATE UNIQUE INDEX "AuthGithub_githubId_key" ON "AuthGithub"("githubId");

-- CreateIndex
CREATE UNIQUE INDEX "LoginType_name_key" ON "LoginType"("name");
