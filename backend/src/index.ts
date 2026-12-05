import "dotenv/config"

import cors from "cors"
import express from "express"

import { authRouter } from "./routes/auth.routes"
import { configurationRouter } from "./routes/configuration.routes"
import { predictionRouter } from "./routes/prediction.routes"

const app = express()
const port = Number(process.env.PORT ?? 4000)

app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
  }),
)
app.use(express.json())

app.get("/", (_req, res) => {
  res.json({
    message: "Credit Risk data API is running",
    status: "success",
  })
})

app.use(authRouter)
app.use(predictionRouter)
app.use(configurationRouter)

app.listen(port, () => {
  console.log(`Express API listening on http://127.0.0.1:${port}`)
})
