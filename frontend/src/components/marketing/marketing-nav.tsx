"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight } from "lucide-react"

import { MarketingLogo } from "@/components/marketing/marketing-logo"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/", label: "Home", exact: true },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#features", label: "Features" },
  { href: "/prediction", label: "Prediction" },
] as const

export function MarketingNav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6ebf2]/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[4.75rem] max-w-[82rem] items-center px-5 sm:px-8">
        <MarketingLogo />
        <nav className="hidden flex-1 justify-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => {
            const active =
              ("exact" in item && item.exact && pathname === "/") ||
              (item.href === "/prediction" && pathname === "/prediction")
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-[15px] font-medium text-[#3d4f66] transition-colors hover:text-[#1a73c7]",
                  active && "font-semibold text-[#0d2244] hover:text-[#0d2244]",
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex gap-3">
          <Link href="/login" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "hidden h-11 sm:inline-flex")}>
            Sign In
          </Link>
          <Link
            href="/prediction"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 gap-2 bg-[#0d2244] text-white hover:bg-[#1a3a66]",
            )}
          >
            Get Started
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
