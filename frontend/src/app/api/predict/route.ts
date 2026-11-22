const API_URL = process.env.API_URL ?? "http://127.0.0.1:8000"

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { detail: "The applicant payload is not valid JSON." },
      { status: 400 },
    )
  }

  try {
    const response = await fetch(`${API_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    })
    const payload = await response.json().catch(() => null)
    return Response.json(
      payload ?? { detail: "The model API returned an empty response." },
      { status: response.status },
    )
  } catch {
    return Response.json(
      {
        detail:
          "Could not reach the FastAPI server. Start it and confirm API_URL points at it (default http://127.0.0.1:8000).",
      },
      { status: 503 },
    )
  }
}
