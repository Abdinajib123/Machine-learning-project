
export const DATASET_FACTS = {
  originalRecords: 32581,
  cleanedRecords: 32409,
  originalFeatures: 12,
  target: "loan_status",
} as const

export const CV_RESULTS = [
  {
    model: "Gradient Boosting",
    accuracy: 0.9319,
    precision: 0.9594,
    recall: 0.719,
    f1: 0.822,
    rocAuc: 0.9353,
    selected: true,
  },
  {
    model: "Random Forest",
    accuracy: 0.925,
    precision: 0.9521,
    recall: 0.6921,
    f1: 0.8015,
    rocAuc: 0.9247,
    selected: false,
  },
  {
    model: "Decision Tree",
    accuracy: 0.9125,
    precision: 0.9457,
    recall: 0.6397,
    f1: 0.7616,
    rocAuc: 0.9023,
    selected: false,
  },
  {
    model: "AdaBoost",
    accuracy: 0.8554,
    precision: 0.878,
    recall: 0.3938,
    f1: 0.5432,
    rocAuc: 0.8817,
    selected: false,
  },
  {
    model: "Logistic Regression",
    accuracy: 0.8617,
    precision: 0.75,
    recall: 0.5515,
    f1: 0.6355,
    rocAuc: 0.8751,
    selected: false,
  },
] as const

export type DemoApplicant = {
  id: string
  age: number
  income: number
  loanAmount: number
  purpose: string
  home: string
  registered: string
}

export type DemoPrediction = {
  id: string
  applicantId: string
  applicant: string
  prediction: "Default" | "Non-Default"
  risk: "Low Risk" | "Medium Risk" | "High Risk"
  defaultProbability: number
  nonDefaultProbability: number
  date: string
  purpose: string
}

export const demoApplicants: DemoApplicant[] = [
  { id: "A-1042", age: 28, income: 60000, loanAmount: 10000, purpose: "Education", home: "Rent", registered: "2026-01-12" },
  { id: "A-1048", age: 41, income: 92000, loanAmount: 18000, purpose: "Medical", home: "Mortgage", registered: "2026-02-03" },
  { id: "A-1103", age: 34, income: 45000, loanAmount: 15000, purpose: "Debt consolidation", home: "Rent", registered: "2026-02-19" },
  { id: "A-1116", age: 52, income: 120000, loanAmount: 22000, purpose: "Home improvement", home: "Own", registered: "2026-03-08" },
  { id: "A-1180", age: 23, income: 31000, loanAmount: 8000, purpose: "Education", home: "Rent", registered: "2026-04-02" },
  { id: "A-1211", age: 37, income: 76000, loanAmount: 12500, purpose: "Personal", home: "Mortgage", registered: "2026-05-14" },
  { id: "A-1264", age: 46, income: 54000, loanAmount: 20000, purpose: "Venture", home: "Rent", registered: "2026-06-21" },
  { id: "A-1302", age: 31, income: 88000, loanAmount: 9000, purpose: "Medical", home: "Own", registered: "2026-07-11" },
  { id: "A-1344", age: 29, income: 41000, loanAmount: 16000, purpose: "Debt consolidation", home: "Rent", registered: "2026-08-09" },
  { id: "A-1407", age: 58, income: 150000, loanAmount: 25000, purpose: "Home improvement", home: "Mortgage", registered: "2026-09-18" },
]

export const demoPredictions: DemoPrediction[] = [
  { id: "P-2201", applicantId: "A-1042", applicant: "A-1042", prediction: "Non-Default", risk: "Low Risk", defaultProbability: 3.57, nonDefaultProbability: 96.43, date: "2026-01-14", purpose: "Education" },
  { id: "P-2208", applicantId: "A-1048", applicant: "A-1048", prediction: "Non-Default", risk: "Low Risk", defaultProbability: 11.2, nonDefaultProbability: 88.8, date: "2026-02-04", purpose: "Medical" },
  { id: "P-2214", applicantId: "A-1103", applicant: "A-1103", prediction: "Default", risk: "High Risk", defaultProbability: 72.4, nonDefaultProbability: 27.6, date: "2026-02-20", purpose: "Debt consolidation" },
  { id: "P-2230", applicantId: "A-1116", applicant: "A-1116", prediction: "Non-Default", risk: "Low Risk", defaultProbability: 6.1, nonDefaultProbability: 93.9, date: "2026-03-09", purpose: "Home improvement" },
  { id: "P-2244", applicantId: "A-1180", applicant: "A-1180", prediction: "Default", risk: "Medium Risk", defaultProbability: 38.5, nonDefaultProbability: 61.5, date: "2026-04-03", purpose: "Education" },
  { id: "P-2261", applicantId: "A-1211", applicant: "A-1211", prediction: "Non-Default", risk: "Low Risk", defaultProbability: 9.4, nonDefaultProbability: 90.6, date: "2026-05-15", purpose: "Personal" },
  { id: "P-2277", applicantId: "A-1264", applicant: "A-1264", prediction: "Default", risk: "High Risk", defaultProbability: 81.0, nonDefaultProbability: 19.0, date: "2026-06-22", purpose: "Venture" },
  { id: "P-2288", applicantId: "A-1302", applicant: "A-1302", prediction: "Non-Default", risk: "Low Risk", defaultProbability: 4.8, nonDefaultProbability: 95.2, date: "2026-07-12", purpose: "Medical" },
  { id: "P-2302", applicantId: "A-1344", applicant: "A-1344", prediction: "Default", risk: "Medium Risk", defaultProbability: 44.2, nonDefaultProbability: 55.8, date: "2026-08-10", purpose: "Debt consolidation" },
  { id: "P-2315", applicantId: "A-1407", applicant: "A-1407", prediction: "Non-Default", risk: "Low Risk", defaultProbability: 8.6, nonDefaultProbability: 91.4, date: "2026-09-19", purpose: "Home improvement" },
  { id: "P-2320", applicantId: "A-1042", applicant: "A-1042", prediction: "Non-Default", risk: "Medium Risk", defaultProbability: 27.3, nonDefaultProbability: 72.7, date: "2026-10-02", purpose: "Education" },
  { id: "P-2331", applicantId: "A-1103", applicant: "A-1103", prediction: "Default", risk: "High Risk", defaultProbability: 66.1, nonDefaultProbability: 33.9, date: "2026-10-21", purpose: "Debt consolidation" },
  { id: "P-2342", applicantId: "A-1211", applicant: "A-1211", prediction: "Non-Default", risk: "Low Risk", defaultProbability: 12.9, nonDefaultProbability: 87.1, date: "2026-11-04", purpose: "Personal" },
  { id: "P-2355", applicantId: "A-1264", applicant: "A-1264", prediction: "Default", risk: "High Risk", defaultProbability: 58.7, nonDefaultProbability: 41.3, date: "2026-11-16", purpose: "Venture" },
]

export function countBy<T>(rows: T[], pick: (row: T) => string) {
  const counts = new Map<string, number>()
  for (const row of rows) {
    const key = pick(row)
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return [...counts.entries()].map(([name, value]) => ({ name, value }))
}

export function monthlyCounts(rows: DemoPrediction[]) {
  const counts = new Map<string, number>()
  for (const row of rows) {
    const month = row.date.slice(0, 7)
    counts.set(month, (counts.get(month) ?? 0) + 1)
  }
  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, predictions]) => ({ month, predictions }))
}

export const DEMO_LABEL =
  "Academic demo data for the dashboard UI. Figures illustrate structure, not live production metrics."

export const ILLUSTRATIVE_NOTE =
  "Illustrative shape only. Exact bin counts from the training file were not stored with this app."

export const illustrativePurpose = [
  { name: "Education", value: 18 },
  { name: "Medical", value: 16 },
  { name: "Personal", value: 15 },
  { name: "Debt consolidation", value: 20 },
  { name: "Venture", value: 14 },
  { name: "Home improvement", value: 17 },
]

export const illustrativeGrade = [
  { name: "A", value: 22 },
  { name: "B", value: 20 },
  { name: "C", value: 18 },
  { name: "D", value: 16 },
  { name: "E", value: 10 },
  { name: "F", value: 8 },
  { name: "G", value: 6 },
]

export const illustrativeAge = [
  { name: "20s", value: 24 },
  { name: "30s", value: 28 },
  { name: "40s", value: 22 },
  { name: "50s", value: 16 },
  { name: "60+", value: 10 },
]

export const illustrativeIncome = [
  { name: "<40k", value: 20 },
  { name: "40–70k", value: 26 },
  { name: "70–100k", value: 22 },
  { name: "100k+", value: 14 },
]

export const illustrativeAmount = [
  { name: "<10k", value: 22 },
  { name: "10–15k", value: 24 },
  { name: "15–20k", value: 18 },
  { name: "20k+", value: 12 },
]

export const illustrativeClassBalance = [
  { name: "Non-default", value: 78 },
  { name: "Default", value: 22 },
]
