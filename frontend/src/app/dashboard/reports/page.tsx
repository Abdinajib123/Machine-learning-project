"use client"

import { useState } from "react"

import { PageHeader } from "@/components/admin/page-header"
import { Button } from "@/components/ui/button"

const reports = [
  {
    title: "Dataset analysis report",
    description: "Training-set record counts and the illustrative distribution charts.",
  },
  {
    title: "Prediction analytics report",
    description: "Demo scores from the public form, kept apart from the training set.",
  },
  {
    title: "Model performance report",
    description: "Cross-validation comparison, with Gradient Boosting selected.",
  },
]

export default function ReportsPage() {
  const [note, setNote] = useState<string | null>(null)

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Reports"
        description="Report cards for the three admin views. Export does not create a file."
      />
      <div className="grid gap-3 lg:grid-cols-3">
        {reports.map((report) => (
          <article key={report.title} className="flex flex-col gap-4 rounded-xl border bg-card p-4">
            <div>
              <h3 className="text-sm font-semibold">{report.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{report.description}</p>
            </div>
            <Button
              type="button"
              variant="outline"
              className="mt-auto h-9"
              onClick={() => setNote(`${report.title}: no file was generated.`)}
            >
              Export
            </Button>
          </article>
        ))}
      </div>
      {note ? <p className="text-sm text-muted-foreground">{note}</p> : null}
    </div>
  )
}
