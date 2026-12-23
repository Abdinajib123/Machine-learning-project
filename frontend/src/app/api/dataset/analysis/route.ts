import { readFile } from "node:fs/promises"
import path from "node:path"

const MODEL_API = process.env.API_URL ?? "http://127.0.0.1:8000"

export async function GET() {
  try {
    const response = await fetch(`${MODEL_API}/dataset/analysis`, { cache: "no-store" })
    if (response.ok) {
      const payload = await response.json()
      return Response.json(payload)
    }
  } catch {
    // use bundled JSON below
  }

  try {
    const filePath = path.join(process.cwd(), "src", "data", "dataset-analysis.json")
    const raw = await readFile(filePath, "utf8")
    return Response.json(JSON.parse(raw))
  } catch {
    return Response.json(
      { error: "Dataset analysis is not available. Run npm run dataset:stats in backend." },
      { status: 503 },
    )
  }
}