"use client"

import Link from "next/link"
import { useState } from "react"
import { ExternalLink, FileDown, LoaderCircle } from "lucide-react"

import { PageHeader } from "@/components/admin/page-header"
import { Button, buttonVariants } from "@/components/ui/button"
import { exportReport, type ReportId } from "@/lib/report-export"
import { cn } from "@/lib/utils"

const reports: {
  id: ReportId
  title: string
  description: string
  href: string
}[] = [
  {
    id: "dataset",
    title: "Dataset analysis report",
    description: "Training CSV summary, distributions, and missing-value counts.",
    href: "/dashboard/analytics/dataset",
  },
  {
    id: "applicants",
    title: "Applicants report",
    description: "Applicant profiles from the public prediction form—demographics and loan details.",
    href: "/dashboard/applicants",
  },
  {
    id: "predictions",
    title: "Prediction analytics report",
    description: "All scores saved from the public prediction form.",
    href: "/dashboard/analytics/predictions",
  },
  {
    id: "model",
    title: "Model performance report",
    description: "Cross-validation metrics; Gradient Boosting is the selected model.",
    href: "/dashboard/analytics/model",
  },
]

export default function ReportsPage() {
  const [exporting, setExporting] = useState<ReportId | null>(null)
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null)

  async function onExport(id: ReportId, title: string) {
    setExporting(id)
    setMessage(null)
    try {
      await exportReport(id)
      setMessage({ kind: "ok", text: `${title} downloaded as CSV.` })
    } catch {
      setMessage({ kind: "error", text: `Could not export ${title}. Check that the API is running.` })
    } finally {
      setExporting(null)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Reports"
        description="Download CSV exports or open the full analytics view for each report."
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {reports.map((report) => {
          const busy = exporting === report.id
          return (
            <article key={report.id} className="flex flex-col gap-4 rounded-xl border bg-card p-4">
              <div>
                <h3 className="text-sm font-semibold">{report.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{report.description}</p>
              </div>
              <div className="mt-auto flex flex-col gap-2 sm:flex-row">
                <Button
                  type="button"
                  className="h-9 flex-1 gap-2 bg-[#0d2244] text-white hover:bg-[#1a3a66]"
                  disabled={busy}
                  onClick={() => onExport(report.id, report.title)}
                >
                  {busy ? (
                    <LoaderCircle className="size-4 animate-spin" aria-hidden />
                  ) : (
                    <FileDown className="size-4" aria-hidden />
                  )}
                  Export CSV
                </Button>
                <Link
                  href={report.href}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "inline-flex h-9 flex-1 items-center justify-center gap-2",
                  )}
                >
                  <ExternalLink className="size-4" aria-hidden />
                  View
                </Link>
              </div>
            </article>
          )
        })}
      </div>
      {message ? (
        <p
          className={cn(
            "text-sm",
            message.kind === "ok" ? "text-[#1a3a66]" : "text-destructive",
          )}
          role="status"
        >
          {message.text}
        </p>
      ) : null}
    </div>
  )
}