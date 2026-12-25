import Link from "next/link"
import { ArrowRight, ClipboardList, Cpu, LineChart } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const STEPS = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Enter applicant data",
    description:
      "Use the prediction form with loan amount, term, income, employment, and history fields aligned to the model.",
  },
  {
    step: "02",
    icon: Cpu,
    title: "Run the ML model",
    description:
      "The API scores default risk with gradient boosting and returns probability, risk level, and supporting signals.",
  },
  {
    step: "03",
    icon: LineChart,
    title: "Review and decide",
    description:
      "Share results with your team, store runs in the dashboard, and refine policies using analytics over time.",
  },
] as const

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1a73c7]">
              How it works
            </p>
            <h2 className="mt-3 text-[1.75rem] font-extrabold tracking-tight text-[#0b1f3f] sm:text-[2.125rem]">
              Three steps from data to decision
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#5a6b82] sm:text-base">
              No heavy integration required to try the model—start with the public flow, then
              scale into the dashboard when your team is ready.
            </p>
            <Link
              href="/prediction"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 inline-flex gap-2 bg-[#1a3a66] text-white hover:bg-[#0d2244]",
              )}
            >
              Start a prediction
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <ol className="relative space-y-0">
            <div
              aria-hidden
              className="absolute bottom-6 left-[1.65rem] top-6 w-px bg-gradient-to-b from-[#1a73c7]/50 via-[#c5d9f0] to-transparent"
            />
            {STEPS.map(({ step, icon: Icon, title, description }) => (
              <li key={step} className="relative flex gap-5 pb-10 last:pb-0">
                <span className="relative z-10 flex size-[3.3rem] shrink-0 flex-col items-center justify-center rounded-2xl border border-[#dce6f2] bg-[#f6f9ff] text-[11px] font-bold text-[#1a73c7] shadow-sm">
                  <Icon className="mb-0.5 size-5" aria-hidden />
                  {step}
                </span>
                <div className="rounded-2xl border border-[#e8eef5] bg-[#fafcff] px-5 py-5 sm:px-6">
                  <h3 className="text-lg font-bold text-[#0b1f3f]">{title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#5a6b82]">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}