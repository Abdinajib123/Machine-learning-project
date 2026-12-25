"use client"

import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { Badge } from "@/components/ui/badge"
import { usePredictions } from "@/lib/use-predictions"

const risks = ["Low Risk", "Moderate Risk", "High Risk"]
const grades = ["A", "B", "C", "D", "E", "F", "G"]
const classes = ["Default", "Non-Default"]

export default function HistoryPage() {
  const { rows, loading, error } = usePredictions()

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Prediction history"
        description="Scores saved when someone uses the public form."
      />
      {loading ? <p className="text-sm text-muted-foreground">Loading prediction history…</p> : null}
      {error ? <p className="text-sm text-muted-foreground">{error}</p> : null}
      {loading ? null : (
        <RecordsTable
          rows={rows}
          searchPlaceholder="Search prediction or applicant"
          searchText={(row) => `${row.id} ${row.applicant} ${row.prediction} ${row.risk} ${row.grade} ${row.purpose}`}
          filters={[
            { id: "risk", label: "All risk categories", value: (row) => row.risk, options: risks },
            { id: "class", label: "All predicted classes", value: (row) => row.prediction, options: classes },
            { id: "grade", label: "All grades", value: (row) => row.grade, options: grades },
          ]}
          columns={[
            { id: "id", header: "Prediction ID", cell: (row) => row.id, sortValue: (row) => row.id },
            { id: "applicant", header: "Applicant", cell: (row) => row.applicant, sortValue: (row) => row.applicant },
            { id: "class", header: "Predicted class", cell: (row) => row.prediction, sortValue: (row) => row.prediction },
            { id: "grade", header: "Assigned grade", cell: (row) => row.grade, sortValue: (row) => row.grade },
            {
              id: "default",
              header: "Default probability",
              cell: (row) => `${row.defaultProbability.toFixed(2)}%`,
              sortValue: (row) => row.defaultProbability,
            },
            {
              id: "nonDefault",
              header: "Non-default probability",
              cell: (row) => `${row.nonDefaultProbability.toFixed(2)}%`,
              sortValue: (row) => row.nonDefaultProbability,
            },
            {
              id: "risk",
              header: "Risk category",
              cell: (row) => <Badge variant="outline">{row.risk}</Badge>,
              sortValue: (row) => row.risk,
            },
            { id: "date", header: "Prediction date", cell: (row) => row.date, sortValue: (row) => row.date },
          ]}
          details={(row) => ({
            title: row.id,
            fields: [
              { label: "Applicant", value: row.applicant },
              { label: "Predicted class", value: row.prediction },
              { label: "Assigned grade", value: row.grade },
              { label: "Default probability", value: `${row.defaultProbability.toFixed(2)}%` },
              { label: "Non-default probability", value: `${row.nonDefaultProbability.toFixed(2)}%` },
              { label: "Risk", value: row.risk },
              { label: "Purpose", value: row.purpose },
              { label: "Date", value: row.date },
            ],
          })}
        />
      )}
    </div>
  )
}
