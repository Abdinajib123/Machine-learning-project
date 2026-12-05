import { proxy } from "@/lib/express-proxy"

type Context = { params: Promise<{ id: string }> }

export async function PUT(request: Request, context: Context) {
  const { id } = await context.params
  const body = await request.json().catch(() => null)
  return proxy("put", `/roles/${id}`, body)
}

export async function DELETE(_request: Request, context: Context) {
  const { id } = await context.params
  return proxy("delete", `/roles/${id}`)
}
