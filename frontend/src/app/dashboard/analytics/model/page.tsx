"use client"

import { CategoryBars } from "@/components/admin/charts"
import { DemoBanner } from "@/components/admin/demo-banner"
import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { Badge } from "@/components/ui/badge"
import { CV_RESULTS } from "@/lib/admin-demo"

const metrics = ["Accuracy", "Precision", "Recall", "F1", "ROC-AUC"] as const

export default function ModelPerformancePage() {
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="ML model performance"
        description="Cross-validation comparison of the five classifiers. Gradient Boosting is the selected model."
      />
      <DemoBanner note="The table uses the recorded cross-validation scores. Final test-set scores were not stored, so they are not filled in." />
      <RecordsTable
        rows={CV_RESULTS.map((row) => ({ ...row, id: row.model }))}
        searchPlaceholder="Search models"
        searchText={(row) => row.model}
        rowClassName={(row) => (row.selected ? "bg-[#eef3fb]" : "")}
        columns={[
          {
            id: "model",
            header: "Model",
            cell: (row) => (
              <span className="inline-flex items-center gap-2">
                {row.model}
                {row.selected ? <Badge>Selected</Badge> : null}
              </span>
            ),
            sortValue: (row) => row.model,
          },
          { id: "accuracy", header: "Accuracy", cell: (row) => row.accuracy.toFixed(4), sortValue: (row) => row.accuracy },
          { id: "precision", header: "Precision", cell: (row) => row.precision.toFixed(4), sortValue: (row) => row.precision },
          { id: "recall", header: "Recall", cell: (row) => row.recall.toFixed(4), sortValue: (row) => row.recall },
          { id: "f1", header: "F1", cell: (row) => row.f1.toFixed(4), sortValue: (row) => row.f1 },
          { id: "roc", header: "ROC-AUC", cell: (row) => row.rocAuc.toFixed(4), sortValue: (row) => row.rocAuc },
        ]}
      />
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
      <section className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border bg-card p-4">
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
        </div>
        <div className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold">Final test-set metrics</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Kept separate from the cross-validation table. These values were not recorded, so they are left blank.
          </p>
          <ul className="mt-3 space-y-1 text-sm">
            {metrics.map((metric) => (
              <li key={metric} className="flex justify-between gap-4">
                <span className="text-muted-foreground">{metric}</span>
                <span>Not recorded</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="rounded-xl border bg-card p-4">
        <h3 className="text-sm font-semibold">Confusion matrix</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Cell counts from the final evaluation were not stored, so the grid is shown without numbers.
        </p>
        <div className="mt-4 grid max-w-sm grid-cols-2 gap-2 text-center text-sm">
          {["True non-default", "False default", "False non-default", "True default"].map((label) => (
            <div key={label} className="rounded-lg border bg-muted/40 px-3 py-6">
              <p className="text-lg font-semibold">—</p>
              <p className="mt-1 text-xs text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
