import bundled from "@/data/dataset-analysis.json"

export type DistributionItem = {
  name: string
  value: number
  count: number
}

export type DatasetAnalysis = {
  sourceFile: string
  generatedFrom: string
  summary: {
    originalRecords: number
    cleanedRecords: number
    rowsRemoved: number
    duplicateRowsRemoved: number
    originalFeatures: number
    target: string
  }
  outlierRemoval: {
    ageOver100: number
    employmentOver60: number
    employmentGteAge: number
    totalRemoved: number
  }
  cleaningNote: string
  classBalance: DistributionItem[]
  loanPurpose: DistributionItem[]
  loanGrade: DistributionItem[]
  ageBands: DistributionItem[]
  incomeBands: DistributionItem[]
  loanAmountBands: DistributionItem[]
  homeOwnership: DistributionItem[]
  missingValues: {
    onCleanedRows: { person_emp_length: number; loan_int_rate: number }
    onOriginalRows: { person_emp_length: number; loan_int_rate: number }
    imputationNote: string
  }
}

/** Chart slices use share (%); table export can use `count`. */
export function chartData(items: DistributionItem[]) {
  return items.map(({ name, value }) => ({ name, value }))
}

export async function loadDatasetAnalysis(): Promise<DatasetAnalysis> {
  try {
    const response = await fetch("/api/dataset/analysis", { cache: "no-store" })
    if (response.ok) {
      return (await response.json()) as DatasetAnalysis
    }
  } catch {
    // fall through to bundled snapshot
  }

  return bundled as DatasetAnalysis
}

export function getBundledDatasetAnalysis(): DatasetAnalysis {
  return bundled as DatasetAnalysis
}