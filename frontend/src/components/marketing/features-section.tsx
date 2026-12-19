import { BarChart3, History, Lock, ShieldCheck, Sparkles, Zap } from "lucide-react"

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI risk scoring",
    description:
      "Gradient-boosting predictions with default probability and clear risk bands for every applicant.",
  },
  {
    icon: Zap,
    title: "Instant assessment",
    description:
      "Submit loan details through the public form and get results in seconds—no manual spreadsheets.",
  },
  {
    icon: BarChart3,
    title: "Analytics dashboard",
    description:
      "Track history, dataset insights, and model performance in a secured workspace for your team.",
  },
  {
    icon: ShieldCheck,
    title: "Decision-ready output",
    description:
      "Readable labels, scores, and factors lenders can act on with confidence and auditability.",
  },
  {
    icon: Lock,
    title: "Role-based access",
    description:
      "Protected dashboard routes with sessions, users, and configuration for enterprise-style control.",
  },
  {
    icon: History,
    title: "Prediction history",
    description:
      "Review past runs, compare outcomes, and export reports for compliance and portfolio reviews.",
  },
] as const

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 bg-[#f6f9ff] py-20 sm:py-24">
      <div className="mx-auto max-w-[82rem] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1a73c7]">Features</p>
          <h2 className="mt-3 text-[1.75rem] font-extrabold tracking-tight text-[#0b1f3f] sm:text-[2.125rem]">
            Everything you need to assess credit risk
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5a6b82] sm:text-base">
            From a fast public prediction flow to a full dashboard—built for lenders who want
            accuracy, speed, and clarity.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="group rounded-2xl border border-[#dce6f2] bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-xl bg-[#eef6ff] text-[#1a73c7] transition-colors group-hover:bg-[#1a73c7] group-hover:text-white">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#0b1f3f]">{title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#5a6b82]">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}