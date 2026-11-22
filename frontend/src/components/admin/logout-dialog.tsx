"use client"

import { useState } from "react"
import { Dialog } from "@base-ui/react/dialog"

import { Button } from "@/components/ui/button"

export function LogoutDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [noted, setNoted] = useState(false)

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) setNoted(false)
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/20" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[min(24rem,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-popover p-5 text-popover-foreground shadow-lg ring-1 ring-foreground/10">
          <Dialog.Title className="text-base font-semibold">Log out of this preview?</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-muted-foreground">
            This dashboard has no sign-in session. Confirming will not call an authentication service.
          </Dialog.Description>
          {noted ? (
            <p className="mt-3 text-sm">Nothing was signed out. You can keep browsing the preview.</p>
          ) : null}
          <div className="mt-5 flex justify-end gap-2">
            <Dialog.Close
              render={<Button type="button" variant="outline" className="h-9" />}
            >
              Stay
            </Dialog.Close>
            <Button type="button" className="h-9" onClick={() => setNoted(true)}>
              Confirm
            </Button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
