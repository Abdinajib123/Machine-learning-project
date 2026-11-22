import { DEMO_LABEL } from "@/lib/admin-demo"

export function DemoBanner({ note }: { note?: string }) {
  return (
    <p className="rounded-lg border border-dashed bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
      {note ?? DEMO_LABEL}
    </p>
  )
}
