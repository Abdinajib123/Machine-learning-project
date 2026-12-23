import "dotenv/config"

import cors from "cors"
import express from "express"

import { prisma } from "./lib/prisma"
import { authRouter } from "./routes/auth.routes"
import { configurationRouter } from "./routes/configuration.routes"
import { predictionRouter } from "./routes/prediction.routes"

const app = express()
const port = Number(process.env.PORT ?? 9000)

app.use(
  cors({
    origin: [
      "http://localhost:1000",
      "http://127.0.0.1:1000",
      "http://164.68.97.146:1000",
      "https://creditrisk.deeroinstitute.com",
      "http://creditrisk.deeroinstitute.com",
    ],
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

  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`)
  })
}

start()
