import type { Request, Response } from "express"
import { Prisma } from "@prisma/client"
import { z } from "zod"

import { prisma } from "../lib/prisma"

const roleSchema = z.object({
  name: z.string().trim().min(1).max(80),
  description: z.string().trim().max(255),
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
      return res.status(409).json({ detail: "A role with this name already exists." })
    }
    if (error.code === "P2025") {
      return res.status(404).json({ detail: "Role not found." })
    }
  }
  return res.status(503).json({ detail: `${fallback} ${safeMessage(error)}` })
}

export async function listRoles(_req: Request, res: Response) {
  try {
    const rows = await prisma.role.findMany({ orderBy: { name: "asc" } })
    return res.json(rows)
  } catch (error) {
    return databaseError(res, error, "Could not load roles.")
  }
}

export async function createRole(req: Request, res: Response) {
  const parsed = roleSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      detail: parsed.error.issues.map((issue) => issue.message).join(" "),
    })
  }

  try {
    const row = await prisma.role.create({ data: parsed.data })
    return res.status(201).json(row)
  } catch (error) {
    return databaseError(res, error, "Could not create the role.")
  }
}

export async function updateRole(req: Request, res: Response) {
  const id = parseId(req.params.id)
  if (id === null) return res.status(400).json({ detail: "Role id is not valid." })

  const parsed = roleSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      detail: parsed.error.issues.map((issue) => issue.message).join(" "),
    })
  }

  try {
    const row = await prisma.role.update({ where: { id }, data: parsed.data })
    return res.json(row)
  } catch (error) {
    return databaseError(res, error, "Could not update the role.")
  }
}

export async function deleteRole(req: Request, res: Response) {
  const id = parseId(req.params.id)
  if (id === null) return res.status(400).json({ detail: "Role id is not valid." })

  try {
    await prisma.role.delete({ where: { id } })
    return res.status(204).send()
  } catch (error) {
    return databaseError(res, error, "Could not delete the role.")
  }
}
