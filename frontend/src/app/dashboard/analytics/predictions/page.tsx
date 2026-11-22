"use client"

import { CircleCheck, Gauge, ShieldAlert, ShieldCheck, Sigma } from "lucide-react"

import { CategoryBars, ShareChart } from "@/components/admin/charts"
import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { KpiCard } from "@/components/admin/stat-card"
import { Badge } from "@/components/ui/badge"
import { countBy, demoPredictions } from "@/lib/admin-demo"

const riskOrder = ["Low Risk", "Medium Risk", "High Risk"] as const
const riskIcons = {
  "Low Risk": ShieldCheck,
  "Medium Risk": Gauge,
  "High Risk": ShieldAlert,
}

export default function PredictionAnalyticsPage() {
  const defaults = demoPredictions.filter((row) => row.prediction === "Default").length
  const risks = countBy(demoPredictions, (row) => row.risk)
  const riskCounts = new Map(risks.map((item) => [item.name, item.value]))

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Prediction analytics" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <KpiCard icon={Sigma} label="Total predictions" value={String(demoPredictions.length)} />
        <KpiCard icon={ShieldAlert} label="Default predictions" value={String(defaults)} />
        <KpiCard icon={CircleCheck} label="Non-default predictions" value={String(demoPredictions.length - defaults)} />
        {riskOrder.map((name) => (
          <KpiCard key={name} icon={riskIcons[name]} label={name} value={String(riskCounts.get(name) ?? 0)} />
        ))}
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <CategoryBars
          title="Loan purpose"
          description="Purpose on the demo form submissions."
          data={countBy(demoPredictions, (row) => row.purpose)}
        />
        <ShareChart title="Risk distribution" description="Demo form submissions." data={risks} />
      </div>
      <RecordsTable
        rows={demoPredictions}
        searchPlaceholder="Search prediction or applicant"
        searchText={(row) => `${row.id} ${row.applicant} ${row.prediction} ${row.risk}`}
        columns={[
          { id: "id", header: "Prediction ID", cell: (row) => row.id, sortValue: (row) => row.id },
          { id: "applicant", header: "Applicant", cell: (row) => row.applicant, sortValue: (row) => row.applicant },
          { id: "class", header: "Predicted class", cell: (row) => row.prediction, sortValue: (row) => row.prediction },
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
