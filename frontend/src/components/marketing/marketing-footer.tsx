import Link from "next/link"

import { MarketingLogo } from "@/components/marketing/marketing-logo"

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/prediction", label: "Prediction" },
  { href: "/login", label: "Login" },
] as const

const YEAR = new Date().getFullYear()

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0d2244] py-12 text-white">
      <div className="mx-auto flex max-w-[82rem] flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <MarketingLogo className="[&_span_span]:text-white [&_span_span:last-child]:text-white/55" />
          <p className="mt-3 max-w-xs text-sm text-white/60">
            AI-assisted credit risk assessment for faster, safer lending decisions.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm" aria-label="Footer">
          {LINKS.map(({ href, label }) => (
            <Link key={label} href={href} className="text-white/70 transition-colors hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-[82rem] border-t border-white/10 px-5 pt-8 text-center text-xs text-white/45 sm:px-8 md:text-left">
        Copyright {YEAR} Credit Risk. All rights reserved.
      </p>
    </footer>
  )
}