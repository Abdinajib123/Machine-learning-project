import { ShieldCheck } from "lucide-react"

import { cn } from "@/lib/utils"

function RiskGauge() {
  return (
    <svg viewBox="0 0 200 108" className="mx-auto mt-2 h-[92px] w-full max-w-[210px]" aria-hidden>
      <defs>
        <linearGradient id="hero-gauge-arc" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="55%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <path
        d="M 28 92 A 72 72 0 0 1 172 92"
        fill="none"
        stroke="#e8eef5"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 28 92 A 72 72 0 0 1 172 92"
        fill="none"
        stroke="url(#hero-gauge-arc)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="168 230"
      />
      <text x="100" y="70" textAnchor="middle" fill="#0b1f3f" fontSize="32" fontWeight="700">
        72
      </text>
      <text x="100" y="88" textAnchor="middle" fill="#5a6b82" fontSize="11">
        Moderate risk
      </text>
    </svg>
  )
}

export function HeroProductVisual({ className }: { className?: string }) {
  const bars = [32, 44, 36, 52, 46, 58]

  return (
    <div
      className={cn("relative mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:max-w-[27rem]", className)}
      aria-hidden
    >
      <div className="pointer-events-none absolute -inset-4 rounded-[1.75rem] bg-[#1a73c7]/8 blur-2xl" />

      <div className="absolute -right-2 top-0 z-20 sm:-right-3">
        <div className="flex size-12 items-center justify-center rounded-xl border border-[#e0eaf5] bg-white shadow-md shadow-[#1a73c7]/12 sm:size-14">
          <ShieldCheck className="size-6 text-[#16a34a] sm:size-7" strokeWidth={2.25} />
        </div>
      </div>

      <div className="absolute -right-1 top-[38%] z-20 hidden rounded-xl border border-[#e0eaf5] bg-white p-2.5 shadow-md shadow-[#1a73c7]/10 sm:block">
        <svg viewBox="0 0 40 40" className="size-8 text-[#1a73c7]" aria-hidden>
          <circle cx="20" cy="10" r="3.5" fill="currentColor" />
          <circle cx="9" cy="28" r="3.5" fill="currentColor" opacity="0.75" />
          <circle cx="31" cy="28" r="3.5" fill="currentColor" opacity="0.75" />
          <path
            d="M20 13 L11 25 M20 13 L29 25 M13 28 L27 28"
            stroke="currentColor"
            strokeWidth="1.75"
            fill="none"
            opacity="0.45"
          />
        </svg>
      </div>

      <div className="relative z-10 rounded-2xl border border-[#dce6f2] bg-white p-5 shadow-[0_24px_48px_-16px_rgba(11,31,63,0.12)] sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5a6b82]">
          Credit risk dashboard
        </p>
        <RiskGauge />
        <div className="mt-4 flex items-end justify-center gap-2">
          {bars.map((h, i) => (
            <div
              key={i}
              className="w-2.5 rounded-full bg-gradient-to-t from-[#1a73c7] to-[#6eb8f7]"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}