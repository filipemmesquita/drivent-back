import { Router } from "express";
import { authenticateToken } from "@/middlewares";
import { getActivities } from "@/controllers/activitie-controller";

const activitiesRouter = Router()

activitiesRouter.get("/", authenticateToken, getActivities)


export {activitiesRouter}