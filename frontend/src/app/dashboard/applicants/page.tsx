"use client"

import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { usePredictions } from "@/lib/use-predictions"

export default function ApplicantsPage() {
  const { rows, loading, error } = usePredictions()
  const purposes = [...new Set(rows.map((row) => row.purpose))]

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Applicants"
        description="People who submitted the public prediction form."
      />
      {loading ? <p className="text-sm text-muted-foreground">Loading saved applicants…</p> : null}
      {error ? <p className="text-sm text-muted-foreground">{error}</p> : null}
      {loading ? null : (
        <RecordsTable
          rows={rows}
          searchPlaceholder="Search applicant, purpose, or home"
          searchText={(row) => `${row.id} ${row.applicant} ${row.purpose} ${row.home} ${row.grade}`}
          filterLabel="All purposes"
          filterValue={(row) => row.purpose}
          filterOptions={purposes}
          columns={[
            { id: "id", header: "Applicant ID", cell: (row) => row.applicant, sortValue: (row) => row.applicant },
            { id: "age", header: "Age", cell: (row) => row.age, sortValue: (row) => row.age },
            {
              id: "income",
              header: "Annual income",
              cell: (row) => row.income.toLocaleString(),
              sortValue: (row) => row.income,
            },
            {
              id: "amount",
              header: "Loan amount",
              cell: (row) => row.loanAmount.toLocaleString(),
              sortValue: (row) => row.loanAmount,
            },
            { id: "purpose", header: "Loan purpose", cell: (row) => row.purpose, sortValue: (row) => row.purpose },
            { id: "grade", header: "Assigned grade", cell: (row) => row.grade, sortValue: (row) => row.grade },
            { id: "home", header: "Home ownership", cell: (row) => row.home, sortValue: (row) => row.home },
            { id: "registered", header: "Submitted", cell: (row) => row.date, sortValue: (row) => row.date },
          ]}
          details={(row) => ({
            title: row.applicant,
            fields: [
              { label: "Age", value: String(row.age) },
              { label: "Annual income", value: row.income.toLocaleString() },
              { label: "Loan amount", value: row.loanAmount.toLocaleString() },
              { label: "Purpose", value: row.purpose },
              { label: "Assigned grade", value: row.grade },
              { label: "Home", value: row.home },
              { label: "Submitted", value: row.date },
              { label: "Prediction", value: row.prediction },
              { label: "Risk", value: row.risk },
            ],
          })}
        />
      )}
    </div>
  )
}
