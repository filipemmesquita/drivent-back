-- DropForeignKey
ALTER TABLE "AuthCredential" DROP CONSTRAINT "AuthCredential_userId_fkey";

-- AddForeignKey
ALTER TABLE "AuthCredential" ADD CONSTRAINT "AuthCredential_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
