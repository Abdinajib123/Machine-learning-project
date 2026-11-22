const API_URL = process.env.API_URL ?? "http://127.0.0.1:8000"

export async function GET() {
  try {
    const response = await fetch(`${API_URL}/health`, { cache: "no-store" })
    const payload = await response.json().catch(() => null)
    return Response.json(
      payload ?? { status: "degraded", model_ready: false },
      { status: response.status },
    )
  } catch {
    return Response.json(
      { status: "offline", model_ready: false },
      { status: 503 },
    )
  }
}
