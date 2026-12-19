import { CreditRiskForm } from "@/components/credit-risk-form"
import { MarketingFooter } from "@/components/marketing/marketing-footer"
import { MarketingNav } from "@/components/marketing/marketing-nav"

export default function PredictionPage() {
  return (
    <div className="flex min-h-svh flex-col bg-[#f6f9ff]">
      <MarketingNav />
      <main className="flex-1">
        <CreditRiskForm />
      </main>
      <MarketingFooter />
    </div>
  )
}