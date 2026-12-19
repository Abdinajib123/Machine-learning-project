import Link from "next/link"
import { ArrowRight, Database, Target } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-[#e8eef5] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl bg-[#0b1f3f] text-white shadow-xl shadow-[#0b1f3f]/20">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:gap-16 lg:p-14">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6eb8f7]">About</p>
              <h2 className="mt-3 text-[1.75rem] font-extrabold tracking-tight sm:text-[2rem]">
                Smarter lending starts with better risk signals
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/75 sm:text-base">
                Credit Risk combines a trained loan-default model with tooling lenders actually use—run
                a quick risk assessment from the prediction page, then scale into the dashboard for
                history, analytics, and access control.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#1a73c7]/30 text-[#6eb8f7]">
                  <Database className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">Data-driven by design</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">
                    Trained on thousands of loan records with features mapped to real underwriting
                    inputs.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#1a73c7]/30 text-[#6eb8f7]">
                  <Target className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold">Built for decisions</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">
                    Clear probabilities and risk tiers—so approvals, declines, and reviews stay
                    consistent.
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <Link
                  href="/prediction"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "gap-2 bg-white text-[#0b1f3f] hover:bg-white/90",
                  )}
                >
                  Start Prediction
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white",
                  )}
                >
                  Sign in to dashboard
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}