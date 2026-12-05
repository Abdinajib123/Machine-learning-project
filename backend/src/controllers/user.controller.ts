import type { Request, Response } from "express"
import { Prisma } from "@prisma/client"
import { z } from "zod"

import { hashPassword } from "../lib/password"
import { prisma } from "../lib/prisma"

const userFields = {
  fullName: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(180),
  roleId: z.number().int().positive().nullable(),
}

const createUserSchema = z.object({
  ...userFields,
  password: z.string().min(6).max(72),
})

const updateUserSchema = z.object({
  ...userFields,
  password: z.string().max(72).optional(),
})

function safeMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "Database error"
  return message.replace(/mysql:\/\/\S+/gi, "mysql://***")
}

function parseId(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value
  const id = Number(raw)
  if (!Number.isInteger(id) || id <= 0) return null
  return id
}

function databaseError(res: Response, error: unknown, fallback: string) {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002") {
      return res.status(409).json({ detail: "A user with this email already exists." })
    }
    if (error.code === "P2025") {
      return res.status(404).json({ detail: "User not found." })
    }
    if (error.code === "P2003") {
      return res.status(400).json({ detail: "The selected role does not exist." })
    }
  }
  return res.status(503).json({ detail: `${fallback} ${safeMessage(error)}` })
}

function present(row: {
  id: number
  fullName: string
  email: string
  roleId: number | null
  role: { name: string } | null
}) {
  return {
    id: row.id,
    fullName: row.fullName,
    email: row.email,
    roleId: row.roleId,
    roleName: row.role?.name ?? "",
  }
}

const userSelect = {
  id: true,
  fullName: true,
  email: true,
  roleId: true,
  role: { select: { name: true } },
} as const

export async function listUsers(_req: Request, res: Response) {
  try {
    const rows = await prisma.user.findMany({
      orderBy: { fullName: "asc" },
      select: userSelect,
    })
    return res.json(rows.map(present))
  } catch (error) {
    return databaseError(res, error, "Could not load users.")
  }
}

export async function createUser(req: Request, res: Response) {
  const parsed = createUserSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      detail: parsed.error.issues.map((issue) => issue.message).join(" "),
    })
  }

  try {
    const row = await prisma.user.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        password: hashPassword(parsed.data.password),
        roleId: parsed.data.roleId,
      },
      select: userSelect,
    })
    return res.status(201).json(present(row))
  } catch (error) {
    return databaseError(res, error, "Could not create the user.")
  }
}

export async function updateUser(req: Request, res: Response) {
  const id = parseId(req.params.id)
  if (id === null) return res.status(400).json({ detail: "User id is not valid." })

  const parsed = updateUserSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      detail: parsed.error.issues.map((issue) => issue.message).join(" "),
    })
  }

  const password = parsed.data.password?.trim()
  if (password && password.length < 6) {
    return res.status(400).json({ detail: "Password must be at least 6 characters." })
  }

  try {
    const row = await prisma.user.update({
      where: { id },
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        roleId: parsed.data.roleId,
        ...(password ? { password: hashPassword(password) } : {}),
      },
      select: userSelect,
    })
    return res.json(present(row))
  } catch (error) {
    return databaseError(res, error, "Could not update the user.")
  }
}

export async function deleteUser(req: Request, res: Response) {
  const id = parseId(req.params.id)
  if (id === null) return res.status(400).json({ detail: "User id is not valid." })

  try {
    await prisma.user.delete({ where: { id } })
    return res.status(204).send()
  } catch (error) {
    return databaseError(res, error, "Could not delete the user.")
  }
}
