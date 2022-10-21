-- CreateEnum
CREATE TYPE "AcommodationTypes" AS ENUM ('Single, Double e Triple', 'Single e Double', 'Single');

-- CreateTable
CREATE TABLE "acommodationTypes" (
    "id" SERIAL NOT NULL,
    "type" "AcommodationTypes" NOT NULL,

    CONSTRAINT "acommodationTypes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "hotels" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "acommodationType" INTEGER NOT NULL,

    CONSTRAINT "hotels_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "hotels_name_key" ON "hotels"("name");

-- AddForeignKey
ALTER TABLE "hotels" ADD CONSTRAINT "hotels_acommodationType_fkey" FOREIGN KEY ("acommodationType") REFERENCES "acommodationTypes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
