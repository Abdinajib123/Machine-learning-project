"use client"

import { PageHeader } from "@/components/admin/page-header"
import { RecordsTable } from "@/components/admin/records-table"
import { demoApplicants } from "@/lib/admin-demo"

const purposes = [...new Set(demoApplicants.map((row) => row.purpose))]

export default function ApplicantsPage() {
  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Applicants"
        description="People registered in this preview. They are not rows from the training dataset."
      />
      <RecordsTable
        rows={demoApplicants}
        searchPlaceholder="Search applicant, purpose, or home"
        searchText={(row) => `${row.id} ${row.purpose} ${row.home}`}
        filterLabel="All purposes"
        filterValue={(row) => row.purpose}
        filterOptions={purposes}
        columns={[
          { id: "id", header: "Applicant ID", cell: (row) => row.id, sortValue: (row) => row.id },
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
          { id: "home", header: "Home ownership", cell: (row) => row.home, sortValue: (row) => row.home },
          { id: "registered", header: "Registration date", cell: (row) => row.registered, sortValue: (row) => row.registered },
        ]}
        details={(row) => ({
          title: row.id,
          fields: [
            { label: "Age", value: String(row.age) },
            { label: "Annual income", value: row.income.toLocaleString() },
            { label: "Loan amount", value: row.loanAmount.toLocaleString() },
            { label: "Purpose", value: row.purpose },
            { label: "Home", value: row.home },
            { label: "Registered", value: row.registered },
          ],
        })}
      />
    </div>
  )
}
