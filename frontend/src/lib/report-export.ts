import { listPredictions } from "@/api/axios"
import { CV_RESULTS } from "@/lib/admin-demo"
import { getBundledDatasetAnalysis, type DistributionItem } from "@/lib/dataset-analysis"
import { toPredictionView } from "@/lib/use-predictions"

function csvEscape(value: string | number | boolean) {
  const s = String(value)
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`
  return s
}

function rowsToCsv(headers: string[], rows: (string | number | boolean)[][]) {
  const lines = [headers.map(csvEscape).join(",")]
  for (const row of rows) {
    lines.push(row.map(csvEscape).join(","))
  }
  return lines.join("\r\n")
}

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement("a")
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

function stamp() {
  return new Date().toISOString().slice(0, 10)
}

function sectionBlock(title: string, headers: string[], rows: (string | number | boolean)[][]) {
  return `${title}\r\n${rowsToCsv(headers, rows)}\r\n`
}

export async function exportDatasetReport() {
  let analysis = getBundledDatasetAnalysis()
  try {
    const response = await fetch("/api/dataset/analysis", { cache: "no-store" })
    if (response.ok) {
      analysis = await response.json()
    }
  } catch {
    // use bundled snapshot
  }

  const { summary, missingValues } = analysis
  let body = `Credit Risk — Dataset analysis report\r\nGenerated,${stamp()}\r\nSource,${analysis.sourceFile}\r\n\r\n`
  body += sectionBlock("Summary", ["Metric", "Value"], [
    ["Original records", summary.originalRecords],
    ["Cleaned records", summary.cleanedRecords],
    ["Rows removed", summary.rowsRemoved],
    ["Original features", summary.originalFeatures],
    ["Target column", summary.target],
    ["Cleaning", analysis.cleaningNote],
    ["Duplicates removed", summary.duplicateRowsRemoved],
    ["Outliers removed (age>100)", analysis.outlierRemoval.ageOver100],
    ["Outliers removed (emp>60)", analysis.outlierRemoval.employmentOver60],
    ["Outliers removed (emp≥age)", analysis.outlierRemoval.employmentGteAge],
    ["Total outlier rows removed", analysis.outlierRemoval.totalRemoved],
  ])
  const dist = (label: string, data: DistributionItem[]) =>
    sectionBlock(
      label,
      ["Category", "Count", "Share (%)"],
      data.map((item) => [item.name, item.count, item.value]),
    )
  body += dist("Default vs non-default", analysis.classBalance)
  body += dist("Loan purpose", analysis.loanPurpose)
  body += dist("Loan grade", analysis.loanGrade)
  body += dist("Age bands", analysis.ageBands)
  body += dist("Income bands", analysis.incomeBands)
  body += dist("Loan amount bands", analysis.loanAmountBands)
  body += dist("Home ownership", analysis.homeOwnership)
  body += sectionBlock("Missing values (original rows)", ["Column", "Missing count"], [
    ["person_emp_length", missingValues.onOriginalRows.person_emp_length],
    ["loan_int_rate", missingValues.onOriginalRows.loan_int_rate],
  ])
  body += sectionBlock("Missing values (cleaned rows)", ["Column", "Missing count"], [
    ["person_emp_length", missingValues.onCleanedRows.person_emp_length],
    ["loan_int_rate", missingValues.onCleanedRows.loan_int_rate],
  ])
  downloadTextFile(`dataset-analysis-report-${stamp()}.csv`, body)
}

export function exportModelPerformanceReport() {
  const body = rowsToCsv(
    ["Model", "Accuracy", "Precision", "Recall", "F1", "ROC-AUC", "Selected"],
    CV_RESULTS.map((row) => [
      row.model,
      row.accuracy,
      row.precision,
      row.recall,
      row.f1,
      row.rocAuc,
      row.selected,
    ]),
  )
  downloadTextFile(`model-performance-report-${stamp()}.csv`, body)
}

export async function exportApplicantsReport() {
  const { data } = await listPredictions()
  const rows = data.map(toPredictionView)
  const body = rowsToCsv(
    ["Applicant ID", "Age", "Annual income", "Loan amount", "Loan purpose", "Assigned grade", "Home ownership", "Submitted"],
    rows.map((row) => [
      row.applicant,
      row.age,
      row.income,
      row.loanAmount,
      row.purpose,
      row.grade,
      row.home,
      row.date,
    ]),
  )
  downloadTextFile(`applicants-report-${stamp()}.csv`, body)
}

export async function exportPredictionAnalyticsReport() {
  const { data } = await listPredictions()
  const rows = data.map(toPredictionView)
  const body = rowsToCsv(
    [
      "Prediction ID",
      "Applicant",
      "Age",
      "Income",
      "Loan amount",
      "Purpose",
      "Assigned grade",
      "Home ownership",
      "Predicted class",
      "Risk category",
      "Default probability (%)",
      "Non-default probability (%)",
      "Date",
    ],
    rows.map((row) => [
      row.id,
      row.applicant,
      row.age,
      row.income,
      row.loanAmount,
      row.purpose,
      row.grade,
      row.home,
      row.prediction,
      row.risk,
      row.defaultProbability.toFixed(2),
      row.nonDefaultProbability.toFixed(2),
      row.date,
    ]),
  )
  downloadTextFile(`prediction-analytics-report-${stamp()}.csv`, body)
}

export type ReportId = "dataset" | "predictions" | "model" | "applicants"

export async function exportReport(id: ReportId) {
  if (id === "dataset") {
    await exportDatasetReport()
    return
  }
  if (id === "model") {
    exportModelPerformanceReport()
    return
  }
  if (id === "applicants") {
    await exportApplicantsReport()
    return
  }
  await exportPredictionAnalyticsReport()
}