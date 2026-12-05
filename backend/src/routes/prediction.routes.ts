import { Router } from "express"

import { createPrediction, listPredictions } from "../controllers/prediction.controller"

export const predictionRouter = Router()

predictionRouter.post("/predict", createPrediction)
predictionRouter.get("/predictions", listPredictions)
