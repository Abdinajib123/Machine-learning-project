import "dotenv/config"

import cors from "cors"
import express from "express"

import { prisma } from "./lib/prisma"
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

async function start() {
  try {
    await prisma.$connect()
    console.log("Database connection successful")
  } catch (error) {
    const message = error instanceof Error ? error.message : "Database connection failed"
    console.error(message.replace(/mysql:\/\/\S+/gi, "mysql://***"))
    process.exit(1)
  }

  app.listen(port, () => {
    console.log(`Server running on port ${port}`)
  })
}

start()
