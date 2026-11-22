"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

export function DetailSheet({
  open,
  title,
  fields,
  onOpenChange,
}: {
  open: boolean
  title: string
  fields: { label: string; value: string }[]
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>Demo record. Not loaded from a database.</SheetDescription>
        </SheetHeader>
        <dl className="flex flex-col gap-3 px-4 pb-4">
          {fields.map((field) => (
            <div key={field.label} className="flex items-baseline justify-between gap-4 border-b pb-2">
              <dt className="text-muted-foreground">{field.label}</dt>
              <dd className="text-right font-medium">{field.value}</dd>
            </div>
          ))}
        </dl>
      </SheetContent>
    </Sheet>
  )
}
