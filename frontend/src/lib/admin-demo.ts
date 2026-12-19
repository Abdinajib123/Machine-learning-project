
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
