import { CategoryBars, ShareChart } from "@/components/admin/charts"
import { DemoBanner } from "@/components/admin/demo-banner"
import { PageHeader } from "@/components/admin/page-header"
import { StatCard } from "@/components/admin/stat-card"
import {
  DATASET_FACTS,
  ILLUSTRATIVE_NOTE,
  illustrativeAge,
  illustrativeAmount,
  illustrativeClassBalance,
  illustrativeGrade,
  illustrativeIncome,
  illustrativePurpose,
} from "@/lib/admin-demo"

export default function DatasetAnalysisPage() {
  const removed = DATASET_FACTS.originalRecords - DATASET_FACTS.cleanedRecords

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Dataset analysis"
        description="The original training dataset, separate from applicants who use the public form."
      />
      <DemoBanner note="Record counts are from the project. Charts on this page are illustrative because the original bin counts were not saved with the app." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Original records" value={DATASET_FACTS.originalRecords.toLocaleString()} />
        <StatCard label="Cleaned records" value={DATASET_FACTS.cleanedRecords.toLocaleString()} hint={`${removed.toLocaleString()} rows removed`} />
        <StatCard label="Original features" value={String(DATASET_FACTS.originalFeatures)} />
        <StatCard label="Target" value={DATASET_FACTS.target} />
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <ShareChart title="Default vs non-default" description={ILLUSTRATIVE_NOTE} data={illustrativeClassBalance} />
        <CategoryBars title="Loan purpose" description={ILLUSTRATIVE_NOTE} data={illustrativePurpose} />
        <CategoryBars title="Loan grade" description={ILLUSTRATIVE_NOTE} data={illustrativeGrade} />
        <CategoryBars title="Age" description={ILLUSTRATIVE_NOTE} data={illustrativeAge} />
        <CategoryBars title="Income" description={ILLUSTRATIVE_NOTE} data={illustrativeIncome} />
        <CategoryBars title="Loan amount" description={ILLUSTRATIVE_NOTE} data={illustrativeAmount} />
      </div>
      <section className="rounded-xl border bg-card p-4">
        <h3 className="text-sm font-semibold">Missing values</h3>
        <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
          The training pipeline fills missing employment length and interest rate before scoring.
          The exact number of missing cells was not stored with this app, so no missing-value counts are shown.
        </p>
      </section>
    </div>
  )
}
