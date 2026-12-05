import axios from "axios"

const API_URL = process.env.EXPRESS_URL ?? "http://127.0.0.1:4000"

export async function GET() {
  try {
    const response = await axios.get(`${API_URL}/predictions`)
    return Response.json(response.data)
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return Response.json(
        error.response.data ?? { detail: "The data API returned an empty response." },
        { status: error.response.status },
      )
    }
    return Response.json(
      { detail: "Could not reach the Express API on port 4000." },
      { status: 503 },
    )
  }
}
