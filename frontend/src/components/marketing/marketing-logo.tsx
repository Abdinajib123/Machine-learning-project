"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart3 } from "lucide-react"
import { cn } from "@/lib/utils"

export function MarketingLogo({ className }: { className?: string }) {
  const pathname = usePathname()

  return (
    <Link
      href="/#hero"
      className={cn("inline-flex items-center gap-3", className)}
      onClick={(event) => {
        if (pathname !== "/") return
        event.preventDefault()
        document.getElementById("hero")?.scrollIntoView({ behavior: "smooth", block: "start" })
        window.history.replaceState(null, "", "/#hero")
      }}
    >
      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-[#0d2244] text-white shadow-md shadow-[#0d2244]/25">
        <BarChart3 className="size-5" aria-hidden />
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-bold text-[#0b1f3f]">Credit Risk</span>
        <span className="block text-[11px] font-medium text-[#5a6b82]">Credit Risk Prediction</span>
      </span>
    </Link>
  )
}
