"use client"

import Link from "next/link"
import { ArrowRight, Gauge, Search, ShieldAlert, Sparkles, Users } from "lucide-react"

import { CategoryBars, ShareChart, TrendChart } from "@/components/admin/charts"
import { RecordsTable } from "@/components/admin/records-table"
import { StatCard } from "@/components/admin/stat-card"
import { Badge } from "@/components/ui/badge"
import { countBy, monthlyDefaults, usePredictions } from "@/lib/use-predictions"

export default function DashboardPage() {
  const { rows, loading, error } = usePredictions()
  const highRisk = rows.filter((row) => row.risk === "High Risk").length
  const recent = rows.slice(0, 8)
  const defaultTrend = monthlyDefaults(rows)
  const countLabel = loading ? "…" : String(rows.length)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
            Credit Risk Admin
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground">Welcome back</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Search predictions"
            className="inline-flex size-10 items-center justify-center rounded-lg border bg-card text-foreground hover:bg-muted"
            onClick={() => {
              const field = document.getElementById("recent-predictions-search")
              field?.scrollIntoView({ behavior: "smooth", block: "center" })
              field?.focus()
            }}
          >
            <Search className="size-4" />
          </button>
          <Link
            href="/dashboard/applicants"
            className="inline-flex h-10 items-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium hover:bg-muted"
          >
            Open Management
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Applicants" value={countLabel} hint="Saved form submissions" />
        <StatCard icon={Sparkles} label="Predictions" value={countLabel} hint="Stored in MySQL" />
        <StatCard icon={ShieldAlert} label="High risk" value={loading ? "…" : String(highRisk)} hint="Flagged for review" />
        <StatCard icon={Gauge} label="Active model" value="Gradient Boosting" hint="Selected model" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <CategoryBars
          title="Loan purpose"
          description="Purpose on saved predictions."
          data={countBy(rows, (row) => row.purpose)}
        />
        <TrendChart
          title="Default predictions"
          description="Months that include a default prediction."
          data={defaultTrend}
        />
        <ShareChart
          title="Risk distribution"
          description="Low, moderate, and high risk on saved predictions."
          data={countBy(rows, (row) => row.risk)}
        />
      </div>

      <section className="flex flex-col gap-3">
        <div>
          <h3 className="text-base font-medium">Recent predictions</h3>
          <p className="text-sm text-muted-foreground">
            {error ?? "Latest rows saved from the public form."}
          </p>
        </div>
        <RecordsTable
          rows={recent}
          searchId="recent-predictions-search"
          searchPlaceholder="Search prediction or applicant"
          searchText={(row) => `${row.id} ${row.applicant} ${row.prediction} ${row.risk} ${row.grade}`}
          filters={[
            { id: "risk", label: "All risk categories", value: (row) => row.risk, options: ["Low Risk", "Moderate Risk", "High Risk"] },
            { id: "class", label: "All predicted classes", value: (row) => row.prediction, options: ["Default", "Non-Default"] },
            { id: "grade", label: "All grades", value: (row) => row.grade, options: ["A", "B", "C", "D", "E", "F", "G"] },
          ]}
          columns={[
            { id: "id", header: "Prediction ID", cell: (row) => row.id, sortValue: (row) => row.id },
            { id: "applicant", header: "Applicant", cell: (row) => row.applicant, sortValue: (row) => row.applicant },
            { id: "prediction", header: "Prediction", cell: (row) => row.prediction, sortValue: (row) => row.prediction },
            { id: "grade", header: "Assigned grade", cell: (row) => row.grade, sortValue: (row) => row.grade },
            {
              id: "risk",
              header: "Risk category",
              cell: (row) => <Badge variant="outline">{row.risk}</Badge>,
              sortValue: (row) => row.risk,
            },
            {
              id: "probability",
              header: "Default probability",
              cell: (row) => `${row.defaultProbability.toFixed(2)}%`,
              sortValue: (row) => row.defaultProbability,
            },
            { id: "date", header: "Date", cell: (row) => row.date, sortValue: (row) => row.date },
          ]}
          details={(row) => ({
            title: row.id,
            fields: [
              { label: "Applicant", value: row.applicant },
              { label: "Prediction", value: row.prediction },
              { label: "Assigned grade", value: row.grade },
              { label: "Risk", value: row.risk },
              { label: "Default probability", value: `${row.defaultProbability.toFixed(2)}%` },
              { label: "Date", value: row.date },
            ],
          })}
        />
      </section>
    </div>
  )
}
