import type { Request, Response } from "express"
import { z } from "zod"

import { prisma } from "../lib/prisma"

const applicantSchema = z.object({
  person_age: z.number().int().gt(0).lte(100),
  person_income: z.number().gt(0),
  person_home_ownership: z.enum(["RENT", "MORTGAGE", "OWN", "OTHER"]),
  person_emp_length: z.number().gte(0).nullable(),
  loan_intent: z.enum([
    "EDUCATION",
    "MEDICAL",
    "VENTURE",
    "PERSONAL",
    "DEBTCONSOLIDATION",
    "HOMEIMPROVEMENT",
  ]),
  loan_grade: z.enum(["A", "B", "C", "D", "E", "F", "G"]).optional(),
  loan_amnt: z.number().gt(0),
  loan_int_rate: z.number().gte(0).nullable(),
  cb_person_default_on_file: z.enum(["N", "Y"]),
  cb_person_cred_hist_length: z.number().int().gte(0),
  loan_percent_income: z.number().gte(0),
})

const predictionSchema = z.object({
  prediction: z.number().int(),
  prediction_label: z.string(),
  default_probability: z.number(),
  non_default_probability: z.number(),
  risk_category: z.string(),
  loan_grade: z.enum(["A", "B", "C", "D", "E", "F", "G"]),
})

function safeMessage(error: unknown) {
  const message = error instanceof Error ? error.message : "Database error"
  return message.replace(/mysql:\/\/\S+/gi, "mysql://***")
}

export async function createPrediction(req: Request, res: Response) {
  const parsed = applicantSchema.safeParse(req.body)
  if (!parsed.success) {
    return res.status(400).json({
      detail: parsed.error.issues.map((issue) => issue.message).join(" "),
    })
  }

  const fastapiUrl = process.env.FASTAPI_URL ?? "http://127.0.0.1:8000"
  let modelResponse: globalThis.Response
  try {
    modelResponse = await fetch(`${fastapiUrl}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    })
  } catch {
    return res.status(503).json({
      detail: "Could not reach the model server. Start FastAPI on port 8000.",
    })
  }

  const payload: unknown = await modelResponse.json().catch(() => null)
  if (!modelResponse.ok) {
    return res.status(modelResponse.status).json(
      payload ?? { detail: "The model API returned an empty response." },
    )
  }

  const prediction = predictionSchema.safeParse(payload)
  if (!prediction.success) {
    return res.status(502).json({
      detail: "The model API returned an unexpected response.",
    })
  }

  const applicant = parsed.data
  const result = prediction.data

  try {
    await prisma.prediction.create({
      data: {
        personAge: applicant.person_age,
        personIncome: applicant.person_income,
        personHomeOwnership: applicant.person_home_ownership,
        personEmpLength: applicant.person_emp_length,
        loanIntent: applicant.loan_intent,
        loanGrade: result.loan_grade,
        loanAmnt: applicant.loan_amnt,
        loanIntRate: applicant.loan_int_rate,
        cbPersonDefaultOnFile: applicant.cb_person_default_on_file,
        cbPersonCredHistLength: applicant.cb_person_cred_hist_length,
        loanPercentIncome: applicant.loan_percent_income,
        prediction: result.prediction,
        predictionLabel: result.prediction_label,
        defaultProbability: result.default_probability,
        nonDefaultProbability: result.non_default_probability,
        riskCategory: result.risk_category,
      },
    })
  } catch (error) {
    return res.status(503).json({
      detail: `The prediction was scored but could not be saved. ${safeMessage(error)}`,
    })
  }

  return res.json(result)
}

export async function listPredictions(_req: Request, res: Response) {
  try {
    const rows = await prisma.prediction.findMany({
      orderBy: { createdAt: "desc" },
    })
    return res.json(rows)
  } catch (error) {
    return res.status(503).json({
      detail: `Could not load saved predictions. ${safeMessage(error)}`,
    })
  }
}
