-- CreateEnum
CREATE TYPE "TicketModality" AS ENUM ('Presencial', 'Online');

-- CreateEnum
CREATE TYPE "HostingModality" AS ENUM ('Sem Hotel', 'Com Hotel');

-- CreateTable
CREATE TABLE "tickets" (
    "id" SERIAL NOT NULL,
    "modality" "TicketModality" NOT NULL DEFAULT E'Online',
    "price" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "tickets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "hostings" (
    "id" SERIAL NOT NULL,
    "modality" "HostingModality" NOT NULL DEFAULT E'Sem Hotel',
    "price" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "hostings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "reservations" (
    "id" SERIAL NOT NULL,
    "ticketId" INTEGER NOT NULL,
    "hostingId" INTEGER NOT NULL,
    "totalPrice" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "reservations_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_ticketId_fkey" FOREIGN KEY ("ticketId") REFERENCES "tickets"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "reservations" ADD CONSTRAINT "reservations_hostingId_fkey" FOREIGN KEY ("hostingId") REFERENCES "hostings"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
