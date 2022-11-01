import * as activitieRepository from "@/repositories/activities-repository";



export async function getActivities(){
    const activities = await activitieRepository.getActivities()
    return activities
}