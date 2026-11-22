import type { LucideIcon } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

export function KpiCard({
  label,
  value,
  icon: Icon,
}: {
  label: string
  value: string
  icon: LucideIcon
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border bg-white px-4 py-3.5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#e7eef8] text-[#1a3a66]">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold tracking-tight text-[#1a3a66]">{value}</p>
      </div>
    </div>
  )
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
}: {
  label: string
  value: string
  hint?: string
  icon?: LucideIcon
}) {
  return (
    <Card className="rounded-2xl border bg-white shadow-none">
      <CardContent className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">{label}</p>
          <p
            className={cn(
              "mt-2 font-semibold tracking-tight text-[#1a3a66]",
              value.length > 14 ? "text-xl leading-snug" : "text-3xl",
            )}
          >
            {value}
          </p>
          {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
        </div>
        {Icon ? (
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#1a3a66] text-white">
            <Icon className="size-5" />
          </span>
        ) : null}
      </CardContent>
    </Card>
  )
}
