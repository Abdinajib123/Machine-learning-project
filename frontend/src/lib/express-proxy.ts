import axios from "axios"

const API_URL = process.env.EXPRESS_URL ?? "http://127.0.0.1:4000"

export async function proxy(
  method: "get" | "post" | "put" | "delete",
  path: string,
  body?: unknown,
) {
  try {
    const response = await axios.request({
      method,
      url: `${API_URL}${path}`,
      data: body,
      validateStatus: () => true,
    })
    if (response.status === 204) return new Response(null, { status: 204 })
    return Response.json(response.data ?? { detail: "The data API returned an empty response." }, {
      status: response.status,
    })
  } catch {
    return Response.json(
      { detail: "Could not reach the Express API on port 4000." },
      { status: 503 },
    )
  }
}
