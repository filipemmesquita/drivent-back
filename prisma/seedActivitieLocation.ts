import {PrismaClient, ActivityLocation } from "@prisma/client";
const prisma = new PrismaClient()

const activitiesLocations: ActivityLocation[] = [
    {id: 1, location: "Auditorio_Principal"},
    {id: 2, location: "Auditorio_Lateral"},
    {id: 3, location: "Sala_De_Workshop"}
]

export default async function seedActivitiesLocations(){
    const activitieLocationOnDB = await prisma.activityLocation.findFirst()
    if(!activitieLocationOnDB){
        await prisma.activityLocation.createMany({data: activitiesLocations})
    }
}