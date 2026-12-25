"use client"

import { CircleCheck, Gauge, ShieldAlert, ShieldCheck, Sigma } from "lucide-react"

import { CategoryBars, ShareChart } from "@/components/admin/charts"
import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { KpiCard } from "@/components/admin/stat-card"
import { Badge } from "@/components/ui/badge"
import { countBy, usePredictions } from "@/lib/use-predictions"

const riskOrder = ["Low Risk", "Moderate Risk", "High Risk"] as const
const grades = ["A", "B", "C", "D", "E", "F", "G"]
const classes = ["Default", "Non-Default"]
const riskIcons = {
  "Low Risk": ShieldCheck,
  "Moderate Risk": Gauge,
  "High Risk": ShieldAlert,
}

export default function PredictionAnalyticsPage() {
  const { rows, loading, error } = usePredictions()
  const defaults = rows.filter((row) => row.prediction === "Default").length
  const risks = countBy(rows, (row) => row.risk)
  const riskCounts = new Map(risks.map((item) => [item.name, item.value]))
  const total = loading ? "…" : String(rows.length)

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Prediction analytics" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <KpiCard icon={Sigma} label="Total predictions" value={total} />
        <KpiCard icon={ShieldAlert} label="Default predictions" value={loading ? "…" : String(defaults)} />
        <KpiCard icon={CircleCheck} label="Non-default predictions" value={loading ? "…" : String(rows.length - defaults)} />
        {riskOrder.map((name) => (
          <KpiCard key={name} icon={riskIcons[name]} label={name} value={String(riskCounts.get(name) ?? 0)} />
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <CategoryBars
          title="Loan purpose"
          description="Purpose on saved predictions."
          data={countBy(rows, (row) => row.purpose)}
        />
        <CategoryBars
          title="Assigned grade"
          description="Grade assigned from interest rate on saved predictions."
          data={countBy(rows, (row) => row.grade)}
        />
        <ShareChart title="Risk distribution" description="Saved form submissions." data={risks} />
      </div>
      {error ? <p className="text-sm text-muted-foreground">{error}</p> : null}
      <RecordsTable
        rows={rows}
        searchPlaceholder="Search prediction or applicant"
        searchText={(row) => `${row.id} ${row.applicant} ${row.prediction} ${row.risk} ${row.grade}`}
        filters={[
          { id: "risk", label: "All risk categories", value: (row) => row.risk, options: [...riskOrder] },
          { id: "class", label: "All predicted classes", value: (row) => row.prediction, options: classes },
          { id: "grade", label: "All grades", value: (row) => row.grade, options: grades },
        ]}
        columns={[
          { id: "id", header: "Prediction ID", cell: (row) => row.id, sortValue: (row) => row.id },
          { id: "applicant", header: "Applicant", cell: (row) => row.applicant, sortValue: (row) => row.applicant },
          { id: "class", header: "Predicted class", cell: (row) => row.prediction, sortValue: (row) => row.prediction },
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
            { label: "Predicted class", value: row.prediction },
            { label: "Assigned grade", value: row.grade },
            { label: "Risk", value: row.risk },
            { label: "Default probability", value: `${row.defaultProbability.toFixed(2)}%` },
            { label: "Purpose", value: row.purpose },
            { label: "Date", value: row.date },
          ],
        })}
      />
    </div>
  )
}
