export const HOME_OWNERSHIP = {
  RENT: "Rent",
  MORTGAGE: "Mortgage",
  OWN: "Own",
  OTHER: "Other",
} as const

export const LOAN_INTENT = {
  EDUCATION: "Education",
  MEDICAL: "Medical",
  VENTURE: "Venture",
  PERSONAL: "Personal",
  DEBTCONSOLIDATION: "Debt consolidation",
  HOMEIMPROVEMENT: "Home improvement",
} as const

export const LOAN_GRADE = {
  A: "Grade A",
  B: "Grade B",
  C: "Grade C",
  D: "Grade D",
  E: "Grade E",
  F: "Grade F",
  G: "Grade G",
} as const

export type HomeOwnership = keyof typeof HOME_OWNERSHIP
export type LoanIntent = keyof typeof LOAN_INTENT
export type LoanGrade = keyof typeof LOAN_GRADE
export type DefaultOnFile = "N" | "Y"

export type ApplicantRequest = {
  person_age: number
  person_income: number
  person_home_ownership: HomeOwnership
  person_emp_length: number | null
  loan_intent: LoanIntent
  loan_grade: LoanGrade
  loan_amnt: number
  loan_int_rate: number | null
  cb_person_default_on_file: DefaultOnFile
  cb_person_cred_hist_length: number
  loan_percent_income: number
}

export type PredictionResponse = {
  prediction: number
  prediction_label: string
  default_probability: number
  non_default_probability: number
  risk_category: string
}

export type ApplicantFormValues = {
  person_age: string
  person_income: string
  person_home_ownership: HomeOwnership | ""
  person_emp_length: string
  loan_intent: LoanIntent | ""
  loan_grade: LoanGrade | ""
  loan_amnt: string
  loan_int_rate: string
  cb_person_default_on_file: DefaultOnFile | ""
  cb_person_cred_hist_length: string
  loan_share_percent: string
}

export const EMPTY_APPLICANT: ApplicantFormValues = {
  person_age: "",
  person_income: "",
  person_home_ownership: "",
  person_emp_length: "",
  loan_intent: "",
  loan_grade: "",
  loan_amnt: "",
  loan_int_rate: "",
  cb_person_default_on_file: "",
  cb_person_cred_hist_length: "",
  loan_share_percent: "",
}

export const SAMPLE_APPLICANT: ApplicantFormValues = {
  person_age: "28",
  person_income: "60000",
  person_home_ownership: "RENT",
  person_emp_length: "5",
  loan_intent: "EDUCATION",
  loan_grade: "B",
  loan_amnt: "10000",
  loan_int_rate: "10.5",
  cb_person_default_on_file: "N",
  cb_person_cred_hist_length: "6",
  loan_share_percent: "17",
}

export type FieldErrors = Partial<Record<keyof ApplicantFormValues, string>>

export function suggestedSharePercent(income: string, amount: string) {
  const parsedIncome = Number(income)
  const parsedAmount = Number(amount)
  if (!(parsedIncome > 0) || !(parsedAmount > 0)) {
    return null
  }
  return ((parsedAmount / parsedIncome) * 100).toFixed(2)
}

export function parseApplicant(
  values: ApplicantFormValues,
): { data: ApplicantRequest } | { errors: FieldErrors } {
  const errors: FieldErrors = {}

  const age = parseInteger(values.person_age, {
    label: "Age",
    min: 1,
    max: 100,
  })
  if (typeof age === "string") errors.person_age = age

  const income = parseRequiredNumber(values.person_income, {
    label: "Annual income",
    minExclusive: 0,
  })
  if (typeof income === "string") errors.person_income = income

  if (!values.person_home_ownership) {
    errors.person_home_ownership = "Choose a home ownership status."
  }

  const employment = parseOptionalNumber(values.person_emp_length, {
    label: "Employment length",
    min: 0,
  })
  if (typeof employment === "string") errors.person_emp_length = employment

  if (!values.loan_intent) {
    errors.loan_intent = "Choose why the loan is needed."
  }

  if (!values.loan_grade) {
    errors.loan_grade = "Choose a loan grade."
  }

  const amount = parseRequiredNumber(values.loan_amnt, {
    label: "Loan amount",
    minExclusive: 0,
  })
  if (typeof amount === "string") errors.loan_amnt = amount

  const rate = parseOptionalNumber(values.loan_int_rate, {
    label: "Interest rate",
    min: 0,
  })
  if (typeof rate === "string") errors.loan_int_rate = rate

  if (!values.cb_person_default_on_file) {
    errors.cb_person_default_on_file = "Say whether a prior default is on file."
  }

  const history = parseInteger(values.cb_person_cred_hist_length, {
    label: "Credit history",
    min: 0,
  })
  if (typeof history === "string") errors.cb_person_cred_hist_length = history

  const share = parseRequiredNumber(values.loan_share_percent, {
    label: "Share of income",
    min: 0,
  })
  if (typeof share === "string") errors.loan_share_percent = share

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  return {
    data: {
      person_age: age as number,
      person_income: income as number,
      person_home_ownership: values.person_home_ownership as HomeOwnership,
      person_emp_length: employment as number | null,
      loan_intent: values.loan_intent as LoanIntent,
      loan_grade: values.loan_grade as LoanGrade,
      loan_amnt: amount as number,
      loan_int_rate: rate as number | null,
      cb_person_default_on_file: values.cb_person_default_on_file as DefaultOnFile,
      cb_person_cred_hist_length: history as number,
      loan_percent_income: (share as number) / 100,
    },
  }
}

function parseInteger(
  value: string,
  options: { label: string; min: number; max?: number },
) {
  const parsed = parseRequiredNumber(value, options)
  if (typeof parsed === "string") return parsed
  if (!Number.isInteger(parsed)) {
    return `${options.label} must be a whole number.`
  }
  return parsed
}

function parseRequiredNumber(
  value: string,
  options: { label: string; min?: number; max?: number; minExclusive?: number },
) {
  const trimmed = value.trim()
  if (!trimmed) return `${options.label} is required.`
  return checkNumber(Number(trimmed), options)
}

function parseOptionalNumber(
  value: string,
  options: { label: string; min?: number; max?: number },
) {
  const trimmed = value.trim()
  if (!trimmed) return null
  return checkNumber(Number(trimmed), options)
}

function checkNumber(
  parsed: number,
  options: { label: string; min?: number; max?: number; minExclusive?: number },
) {
  if (!Number.isFinite(parsed)) return `${options.label} must be a number.`
  if (options.minExclusive !== undefined && parsed <= options.minExclusive) {
    return `${options.label} must be greater than ${options.minExclusive}.`
  }
  if (options.min !== undefined && parsed < options.min) {
    return `${options.label} must be at least ${options.min}.`
  }
  if (options.max !== undefined && parsed > options.max) {
    return `${options.label} must be at most ${options.max}.`
  }
  return parsed
}

export function apiErrorMessage(payload: unknown) {
  if (!payload || typeof payload !== "object" || !("detail" in payload)) {
    return "The model could not score this applicant."
  }

  const detail = (payload as { detail: unknown }).detail
  if (typeof detail === "string" && detail.trim()) return detail

  if (Array.isArray(detail)) {
    const messages = detail.flatMap((item) => {
      if (!item || typeof item !== "object" || !("msg" in item)) return []
      const message = String(item.msg)
      const loc =
        "loc" in item && Array.isArray(item.loc)
          ? item.loc
              .filter((part: unknown) => part !== "body")
              .join(".")
          : ""
      return [loc ? `${loc}: ${message}` : message]
    })
    if (messages.length > 0) return messages.join(" ")
  }

  return "The model rejected this applicant."
}
