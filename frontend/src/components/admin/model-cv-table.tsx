"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { CV_RESULTS } from "@/lib/admin-demo"
import { cn } from "@/lib/utils"

type CvRow = (typeof CV_RESULTS)[number]

export function ModelCvTable() {
  const [query, setQuery] = useState("")

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return [...CV_RESULTS]
    return CV_RESULTS.filter((row) => row.model.toLowerCase().includes(needle))
  }, [query])

  return (
    <section className="relative z-10 rounded-xl border bg-card shadow-sm">
      <div className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {rows.length} model{rows.length === 1 ? "" : "s"}
        </p>
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            placeholder="Search models"
            className="h-9 pl-9"
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="bg-[#1a3a66] text-left text-xs font-semibold tracking-wide text-white uppercase">
              <th className="px-4 py-3">Model</th>
              <th className="px-4 py-3">Accuracy</th>
              <th className="px-4 py-3">Precision</th>
              <th className="px-4 py-3">Recall</th>
              <th className="px-4 py-3">F1</th>
              <th className="px-4 py-3">ROC-AUC</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  No matching models.
                </td>
              </tr>
            ) : (
              rows.map((row: CvRow) => (
                <tr
                  key={row.model}
                  className={cn(
                    "border-b border-border last:border-b-0 hover:bg-[#f4f7fb]",
                    row.selected && "bg-[#eef3fb]",
                  )}
                >
                  <td className="px-4 py-3.5 font-medium text-[#1a3a66]">
                    <span className="inline-flex items-center gap-2">
                      {row.model}
                      {row.selected ? <Badge>Selected</Badge> : null}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 tabular-nums">{row.accuracy.toFixed(4)}</td>
                  <td className="px-4 py-3.5 tabular-nums">{row.precision.toFixed(4)}</td>
                  <td className="px-4 py-3.5 tabular-nums">{row.recall.toFixed(4)}</td>
                  <td className="px-4 py-3.5 tabular-nums">{row.f1.toFixed(4)}</td>
                  <td className="px-4 py-3.5 tabular-nums">{row.rocAuc.toFixed(4)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t px-4 py-3 text-sm text-muted-foreground">
        1–{rows.length} of {CV_RESULTS.length}
      </div>
    </section>
  )
}