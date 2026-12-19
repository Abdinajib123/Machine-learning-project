import { proxy } from "@/lib/express-proxy"

export function GET() {
  return proxy("get", "/roles")
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  return proxy("post", "/roles", body)
}
