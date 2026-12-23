"use client"

import { useEffect, useState } from "react"

import { CategoryBars, ShareChart } from "@/components/admin/charts"
import { PageHeader } from "@/components/admin/page-header"
import { StatCard } from "@/components/admin/stat-card"
import { chartData, loadDatasetAnalysis, type DatasetAnalysis } from "@/lib/dataset-analysis"

export default function DatasetAnalysisPage() {
  const [analysis, setAnalysis] = useState<DatasetAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadDatasetAnalysis()
      .then(setAnalysis)
      .catch(() => setError("Could not load dataset analysis."))
  }, [])

  if (error) {
    return (
      <div className="flex flex-col gap-5">
        <PageHeader title="Dataset analysis" />
        <p className="text-sm text-destructive">{error}</p>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="flex flex-col gap-5">
        <PageHeader title="Dataset analysis" />
        <p className="text-sm text-muted-foreground">Loading training-set statistics…</p>
      </div>
    )
  }

  const { summary, missingValues } = analysis
  const removed = summary.rowsRemoved

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Dataset analysis" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Original records" value={summary.originalRecords.toLocaleString()} />
        <StatCard
          label="Cleaned records"
          value={summary.cleanedRecords.toLocaleString()}
          hint={`${removed.toLocaleString()} rows removed`}
        />
        <StatCard label="Original features" value={String(summary.originalFeatures)} />
        <StatCard label="Target" value={summary.target} />
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <ShareChart
          title="Default vs non-default"
          description="Share of cleaned training rows (loan_status)."
          data={chartData(analysis.classBalance)}
        />
        <CategoryBars title="Loan purpose" description="Share of cleaned rows by loan_intent." data={chartData(analysis.loanPurpose)} />
        <CategoryBars title="Loan grade" description="Share of cleaned rows by loan_grade." data={chartData(analysis.loanGrade)} />
        <CategoryBars title="Age" description="Share of cleaned rows by age band." data={chartData(analysis.ageBands)} />
        <CategoryBars title="Income" description="Share of cleaned rows by annual income band." data={chartData(analysis.incomeBands)} />
        <CategoryBars title="Loan amount" description="Share of cleaned rows by loan amount band." data={chartData(analysis.loanAmountBands)} />
      </div>
      <section className="rounded-xl border bg-card p-4">
        <h3 className="text-sm font-semibold">Outlier removal (after duplicates)</h3>
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">Applicants with age &gt; 100</dt>
            <dd className="font-medium tabular-nums">{analysis.outlierRemoval.ageOver100}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">Employment length &gt; 60</dt>
            <dd className="font-medium tabular-nums">{analysis.outlierRemoval.employmentOver60}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">Employment length ≥ age</dt>
            <dd className="font-medium tabular-nums">{analysis.outlierRemoval.employmentGteAge}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">Total outlier rows removed</dt>
            <dd className="font-medium tabular-nums">{analysis.outlierRemoval.totalRemoved}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2 sm:col-span-2">
            <dt className="text-muted-foreground">Duplicate rows removed</dt>
            <dd className="font-medium tabular-nums">{summary.duplicateRowsRemoved}</dd>
          </div>
        </dl>
      </section>
      <section className="rounded-xl border bg-card p-4">
        <h3 className="text-sm font-semibold">Missing values</h3>
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">person_emp_length (original)</dt>
            <dd className="font-medium tabular-nums">{missingValues.onOriginalRows.person_emp_length.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">loan_int_rate (original)</dt>
            <dd className="font-medium tabular-nums">{missingValues.onOriginalRows.loan_int_rate.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">person_emp_length (cleaned)</dt>
            <dd className="font-medium tabular-nums">{missingValues.onCleanedRows.person_emp_length.toLocaleString()}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-border/60 pb-2">
            <dt className="text-muted-foreground">loan_int_rate (cleaned)</dt>
            <dd className="font-medium tabular-nums">{missingValues.onCleanedRows.loan_int_rate.toLocaleString()}</dd>
          </div>
        </dl>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{missingValues.imputationNote}</p>
      </section>
    </div>
  )
}