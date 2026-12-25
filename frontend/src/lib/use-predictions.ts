"use client"

import { useEffect, useState } from "react"

import { listPredictions, type PredictionRecord } from "@/api/axios"
import {
  HOME_OWNERSHIP,
  LOAN_INTENT,
  type HomeOwnership,
  type LoanIntent,
} from "@/lib/credit-risk"

export type PredictionView = {
  id: string
  applicant: string
  age: number
  income: number
  loanAmount: number
  purpose: string
  grade: string
  home: string
  prediction: string
  risk: string
  defaultProbability: number
  nonDefaultProbability: number
  date: string
  month: string
}

function purposeLabel(value: string) {
  return value in LOAN_INTENT ? LOAN_INTENT[value as LoanIntent] : value
}

function homeLabel(value: string) {
  return value in HOME_OWNERSHIP ? HOME_OWNERSHIP[value as HomeOwnership] : value
}

export function toPredictionView(row: PredictionRecord): PredictionView {
  const date = row.createdAt.slice(0, 10)
  return {
    id: `P-${row.id}`,
    applicant: `A-${row.id}`,
    age: row.personAge,
    income: row.personIncome,
    loanAmount: row.loanAmnt,
    purpose: purposeLabel(row.loanIntent),
    grade: row.loanGrade,
    home: homeLabel(row.personHomeOwnership),
    prediction: row.predictionLabel,
    risk: row.riskCategory === "Medium Risk" ? "Moderate Risk" : row.riskCategory,
    defaultProbability: row.defaultProbability,
    nonDefaultProbability: row.nonDefaultProbability,
    date,
    month: row.createdAt.slice(0, 7),
  }
}

export function usePredictions() {
  const [rows, setRows] = useState<PredictionView[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    listPredictions()
      .then(({ data }) => {
        if (!cancelled) setRows(data.map(toPredictionView))
      })
      .catch(() => {
        if (!cancelled) setError("Could not load saved predictions.")
      })
    return () => {
      cancelled = true
    }
  }, [])

  return {
    rows: rows ?? [],
    loading: rows === null && error === null,
    error,
  }
}

export function countBy<T>(rows: T[], pick: (row: T) => string) {
  const counts = new Map<string, number>()
  for (const row of rows) {
    const key = pick(row)
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return [...counts.entries()].map(([name, value]) => ({ name, value }))
}

export function monthlyDefaults(rows: PredictionView[]) {
  const counts = new Map<string, number>()
  for (const row of rows) {
    if (row.prediction !== "Default") continue
    counts.set(row.month, (counts.get(row.month) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, predictions]) => ({ month, predictions }))
}
