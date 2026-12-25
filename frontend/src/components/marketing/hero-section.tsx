import Link from "next/link"
import { ArrowRight, Cpu, Database, Play, Rocket, Sparkles, Zap } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Hero uses CSS gradient (set `HERO_USE_BG_IMAGE` + `HERO_BG_IMAGE` to use a PNG instead). */
export const HERO_USE_BG_IMAGE = false
export const HERO_BG_IMAGE = "/hero-bg-2.png"
const STATS = [
  { icon: Database, value: "32K+", label: "Loan Records" },
  { icon: Cpu, value: "AI-Powered", label: "Model" },
  { icon: Zap, value: "Fast", label: "Risk Assessment" },
] as const

const STAT_LABEL_CLASS =
  "mt-0.5 whitespace-nowrap text-[11px] font-medium uppercase tracking-wide text-[#5a6b82]"

export function HeroSection() {
  return (
    <section id="hero" className="relative isolate scroll-mt-20 overflow-hidden bg-[#f6f9fd]">
      <HeroBgLayer />

      <div className="relative mx-auto flex min-h-[min(420px,72vh)] max-w-[82rem] flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="relative z-10 mx-auto w-full max-w-[40rem] text-center lg:max-w-[58rem]">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#b8d4f0] bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1a73c7] shadow-sm sm:text-[11px]">
              <Sparkles className="size-3.5 shrink-0 text-[#1a73c7]" aria-hidden />
              AI-Powered Credit Risk Prediction
            </p>

            <h1 className="mt-7 text-[1.85rem] font-extrabold leading-[1.15] tracking-tight text-[#0b1f3f] sm:text-[2.25rem] lg:text-[2.65rem]">
              <span className="block lg:whitespace-nowrap">Understand Credit Risk. Make</span>
              <span className="block text-[#1a73c7] lg:whitespace-nowrap">Better Decisions.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-[34rem] text-[14px] leading-[1.75] text-[#5a6b82] sm:max-w-[36rem] sm:text-[15px] sm:leading-[1.8]">
              Predict loan default risk quickly and accurately using an AI-powered, data-driven
              <br />
              model, helping lenders make smarter and safer lending decisions.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/prediction"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-[3.1rem] gap-2 rounded-full bg-[#0d2244] px-6 text-[14px] font-semibold text-white shadow-md shadow-[#0d2244]/20 hover:bg-[#1a3a66] sm:px-7 sm:text-[15px]",
                )}
              >
                <Rocket className="size-4" aria-hidden />
                Start Prediction
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/#how-it-works"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-[3.1rem] gap-3 rounded-full border-[#c5d9f0] bg-white/90 px-6 text-[14px] font-semibold text-[#0b1f3f] hover:bg-white sm:px-7 sm:text-[15px]",
                )}
              >
                <span className="inline-flex size-7 items-center justify-center rounded-full border border-[#c5d9f0] bg-[#eef6ff]">
                  <Play className="size-3 fill-[#1a73c7] text-[#1a73c7]" aria-hidden />
                </span>
                Learn More
              </Link>
            </div>

            <ul className="mt-12 flex flex-col items-center gap-6 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-0">
              {STATS.map(({ icon: Icon, value, label }, index) => (
                <li
                  key={label}
                  className={cn(
                    "flex items-center gap-2.5 sm:gap-3 sm:px-5",
                    index > 0 && "sm:border-l sm:border-[#d5dee9]",
                  )}
                >
                  <Icon className="size-5 shrink-0 text-[#1a73c7] sm:size-[1.35rem]" aria-hidden />
                  <div className="text-left leading-tight">
                    <p className="text-[15px] font-bold text-[#0b1f3f] sm:text-base">{value}</p>
                    <p className={STAT_LABEL_CLASS}>{label}</p>
                  </div>
                </li>
              ))}
            </ul>
        </div>
      </div>
    </section>
  )
}

function HeroBgLayer() {
  if (HERO_USE_BG_IMAGE) {
    return (
      <div
        aria-hidden
        className="absolute inset-0 bg-[#f8fbff] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${HERO_BG_IMAGE}')` }}
      />
    )
  }

  return (
    <div
      aria-hidden
      className="absolute inset-0 bg-[#f6f9fd]"
      style={{
        backgroundImage: [
          "radial-gradient(ellipse 85% 75% at 50% 42%, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0) 58%)",
          "linear-gradient(to right, #ffffff 0%, #f0f6fc 30%, #c5d8eb 52%, #5a82a8 72%, #2a4568 88%, #0d2244 100%)",
        ].join(", "),
      }}
    />
  )
}