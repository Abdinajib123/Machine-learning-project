"use client"

import { CategoryBars } from "@/components/admin/charts"
import { ModelCvTable } from "@/components/admin/model-cv-table"
import { PageHeader } from "@/components/admin/page-header"
import { CV_RESULTS } from "@/lib/admin-demo"

export default function ModelPerformancePage() {
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="ML model performance"
        description="Cross-validation comparison of the five classifiers. Gradient Boosting is the selected model."
      />
      <ModelCvTable />
      <CategoryBars
        title="Cross-validation ROC-AUC"
        description="Same scores as the table above."
        data={CV_RESULTS.map((row) => ({
          name:
            row.model === "Gradient Boosting"
              ? "Grad. Boost"
              : row.model === "Random Forest"
                ? "Rand. Forest"
                : row.model === "Decision Tree"
                  ? "Dec. Tree"
                  : row.model === "Logistic Regression"
                    ? "Log. Reg."
                    : row.model,
          value: Number(row.rocAuc.toFixed(4)),
        }))}
      />
      <section className="rounded-xl border bg-card p-4">
        <h3 className="text-sm font-semibold">Final model</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Selected algorithm</dt>
            <dd>Gradient Boosting</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Saved artifact</dt>
            <dd>credit_risk_model.joblib</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Selection basis</dt>
            <dd>Cross-validation</dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
