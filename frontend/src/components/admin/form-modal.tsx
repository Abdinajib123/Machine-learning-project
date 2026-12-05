"use client"

import { Dialog } from "@base-ui/react/dialog"
import { XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function FormModal({
  open,
  title,
  description,
  onOpenChange,
  children,
}: {
  open: boolean
  title: string
  description?: string
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#0d2244]/40" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 flex w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-2xl border bg-white p-6 shadow-xl outline-none">
          <div className="pr-8">
            <Dialog.Title className="text-lg font-semibold text-[#0d2244]">{title}</Dialog.Title>
            {description ? (
              <Dialog.Description className="mt-1 text-sm text-muted-foreground">
                {description}
              </Dialog.Description>
            ) : null}
          </div>
          <Dialog.Close
            aria-label="Close"
            className="absolute top-4 right-4"
            render={<Button variant="ghost" size="icon-sm" />}
          >
            <XIcon />
          </Dialog.Close>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
