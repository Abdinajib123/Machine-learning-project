import type { Request, Response } from "express"
import { z } from "zod"

import { verifyPassword } from "../lib/password"
import { prisma } from "../lib/prisma"

const loginSchema = z.object({
  email: z.string().trim().email().max(180),
  password: z.string().min(1).max(72),
})

function safeMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "Database error"
  return message.replace(/mysql:\/\/\S+/gi, "mysql://***")
}

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({ detail: "Enter a valid email and password." })
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email },
      select: {
        id: true,
        fullName: true,
        email: true,
        password: true,
        role: { select: { name: true } },
      },
    })

    if (!user || !verifyPassword(parsed.data.password, user.password)) {
      return res.status(401).json({ detail: "Email or password is incorrect." })
    }

    return res.json({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      roleName: user.role?.name ?? "",
    })
  } catch (error) {
    return res.status(503).json({
      detail: `Could not sign in. ${safeMessage(error)}`,
    })
  }
}
