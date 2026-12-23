"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { AlertCircle, LoaderCircle, ShieldCheck } from "lucide-react"
import { Cell, Pie, PieChart } from "recharts"

import { getModelHealth, predictApplicant } from "@/api/axios"

import { Button } from "@/components/ui/button"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  apiErrorMessage,
  EMPTY_APPLICANT,
  HOME_OWNERSHIP,
  LOAN_GRADE,
  LOAN_INTENT,
  SAMPLE_APPLICANT,
  suggestedSharePercent,
  parseApplicant,
  type ApplicantFormValues,
  type DefaultOnFile,
  type FieldErrors,
  type HomeOwnership,
  type LoanGrade,
  type LoanIntent,
  type PredictionResponse,
} from "@/lib/credit-risk"

type HealthState =
  | { kind: "loading" }
  | { kind: "ready"; modelReady: boolean }
  | { kind: "offline" }

const controlClass = "h-11 bg-white"

export function CreditRiskForm() {
  const [values, setValues] = useState<ApplicantFormValues>(EMPTY_APPLICANT)
  const [shareLocked, setShareLocked] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<PredictionResponse | null>(null)
  const [requestError, setRequestError] = useState<string | null>(null)
  const [showResults, setShowResults] = useState(false)
  const [health, setHealth] = useState<HealthState>({ kind: "loading" })

  const suggested = suggestedSharePercent(values.person_income, values.loan_amnt)

  useEffect(() => {
    let cancelled = false
    getModelHealth()
      .then(({ data }) => {
        if (cancelled) return
        if (data.model_ready === undefined) {
          setHealth({ kind: "offline" })
          return
        }
        setHealth({ kind: "ready", modelReady: Boolean(data.model_ready) })
      })
      .catch(() => {
        if (!cancelled) setHealth({ kind: "offline" })
      })
    return () => {
      cancelled = true
    }
  }, [])

  function update<K extends keyof ApplicantFormValues>(
    key: K,
    value: ApplicantFormValues[K],
  ) {
    const draft = { ...values, [key]: value }
    const autoShare =
      !shareLocked && (key === "person_income" || key === "loan_amnt")
        ? suggestedSharePercent(draft.person_income, draft.loan_amnt)
        : null
    if (autoShare) draft.loan_share_percent = autoShare

    setValues(draft)
    setErrors((current) => {
      if (!current[key] && !(autoShare && current.loan_share_percent)) {
        return current
      }
      const next = { ...current }
      delete next[key]
      if (autoShare) delete next.loan_share_percent
      return next
    })
  }

  function loadSample() {
    setValues(SAMPLE_APPLICANT)
    setShareLocked(true)
    setErrors({})
    setRequestError(null)
  }

  function clearForm() {
    setValues(EMPTY_APPLICANT)
    setShareLocked(false)
    setErrors({})
    setResult(null)
    setRequestError(null)
    setShowResults(false)
  }

  function useCalculatedShare() {
    if (!suggested) return
    setShareLocked(false)
    setValues((current) => ({ ...current, loan_share_percent: suggested }))
    setErrors((current) => {
      if (!current.loan_share_percent) return current
      const next = { ...current }
      delete next.loan_share_percent
      return next
    })
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = parseApplicant(values)
    if ("errors" in parsed) {
      setErrors(parsed.errors)
      setResult(null)
      setRequestError(null)
      return
    }

    setShowResults(true)
    setPending(true)
    setRequestError(null)
    try {
      const { data } = await predictApplicant(parsed.data)
      setResult(data)
    } catch (error) {
      setResult(null)
      if (axios.isAxiosError(error)) {
        setRequestError(apiErrorMessage(error.response?.data))
        return
      }
      setRequestError("The request to the prediction API failed.")
    } finally {
      setPending(false)
    }
  }

  const grades = Object.keys(LOAN_GRADE) as LoanGrade[]

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <div className="mb-5 flex items-center justify-between gap-4 lg:max-w-xl">
        <h1 className="text-2xl font-semibold tracking-tight">Credit risk</h1>
        <ModelStatus health={health} />
      </div>

      <div
        className={cn(
          "items-start gap-8",
          showResults
            ? "grid lg:grid-cols-[minmax(0,36rem)_minmax(260px,22rem)] lg:justify-center"
            : "flex justify-center",
        )}
      >
        <form
          onSubmit={onSubmit}
          autoComplete="off"
          className="w-full max-w-xl shrink-0 overflow-hidden rounded-2xl border bg-white shadow-sm"
        >
        <div className="flex flex-col gap-8 p-5 sm:p-7">
          <FieldSet>
            <SectionHeading>Applicant</SectionHeading>
            <FieldGroup className="grid gap-4 sm:grid-cols-2">
              <NumberField
                id="person_age"
                label="Age"
                value={values.person_age}
                error={errors.person_age}
                min={1}
                max={100}
                step={1}
                placeholder="28"
                onChange={(value) => update("person_age", value)}
              />
              <NumberField
                id="person_income"
                label="Annual income"
                value={values.person_income}
                error={errors.person_income}
                min={0}
                step="0.01"
                placeholder="60000"
                onChange={(value) => update("person_income", value)}
              />
              <ChoiceField
                id="person_home_ownership"
                label="Home"
                placeholder="Rent, own, or mortgage"
                value={values.person_home_ownership}
                items={HOME_OWNERSHIP}
                error={errors.person_home_ownership}
                onChange={(value) =>
                  update("person_home_ownership", value as HomeOwnership | "")
                }
              />
              <NumberField
                id="person_emp_length"
                label="Years employed"
                value={values.person_emp_length}
                error={errors.person_emp_length}
                min={0}
                step="0.1"
                placeholder="Optional"
                onChange={(value) => update("person_emp_length", value)}
              />
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <SectionHeading>Loan</SectionHeading>
            <FieldGroup className="grid gap-4 sm:grid-cols-2">
              <ChoiceField
                id="loan_intent"
                label="Purpose"
                placeholder="Why they need it"
                value={values.loan_intent}
                items={LOAN_INTENT}
                error={errors.loan_intent}
                onChange={(value) => update("loan_intent", value as LoanIntent | "")}
              />
              <NumberField
                id="loan_amnt"
                label="Amount"
                value={values.loan_amnt}
                error={errors.loan_amnt}
                min={0}
                step="0.01"
                placeholder="10000"
                onChange={(value) => update("loan_amnt", value)}
              />
              <NumberField
                id="loan_int_rate"
                label="Interest rate"
                value={values.loan_int_rate}
                error={errors.loan_int_rate}
                min={0}
                step="0.01"
                placeholder="Optional"
                onChange={(value) => update("loan_int_rate", value)}
              />
              <Field data-invalid={Boolean(errors.loan_share_percent)}>
                <FieldLabel htmlFor="loan_share_percent">Share of income</FieldLabel>
                <div className="relative">
                  <Input
                    id="loan_share_percent"
                    className={cn(controlClass, "pr-8")}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="0.01"
                    placeholder={suggested ?? "17"}
                    value={values.loan_share_percent}
                    aria-invalid={Boolean(errors.loan_share_percent)}
                    onChange={(event) => {
                      setShareLocked(true)
                      update("loan_share_percent", event.target.value)
                    }}
                  />
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                    %
                  </span>
                </div>
                {shareLocked && suggested ? (
                  <button
                    type="button"
                    className="w-fit text-sm text-primary underline-offset-4 hover:underline"
                    onClick={useCalculatedShare}
                  >
                    Use {suggested}%
                  </button>
                ) : null}
                <FieldError>{errors.loan_share_percent}</FieldError>
              </Field>
              <Field
                className="sm:col-span-2"
                data-invalid={Boolean(errors.loan_grade)}
              >
                <FieldLabel>Grade</FieldLabel>
                <div className="grid grid-cols-7 gap-1.5">
                  {grades.map((grade) => {
                    const selected = values.loan_grade === grade
                    return (
                      <button
                        key={grade}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => update("loan_grade", grade)}
                        className={cn(
                          "h-11 rounded-lg border text-sm font-medium transition-colors",
                          selected
                            ? "border-[#0d2244] bg-[#0d2244] text-white"
                            : "border-border bg-white hover:bg-muted/60",
                        )}
                      >
                        {grade}
                      </button>
                    )
                  })}
                </div>
                <FieldError>{errors.loan_grade}</FieldError>
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <SectionHeading>Credit</SectionHeading>
            <FieldGroup className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={Boolean(errors.cb_person_default_on_file)}>
                <FieldLabel>Prior default</FieldLabel>
                <div className="grid grid-cols-2 gap-1.5">
                  <Button
                    type="button"
                    variant="outline"
                    className={cn(
                      "h-11",
                      values.cb_person_default_on_file === "N" &&
                        "border-[#0d2244] bg-[#0d2244] text-white hover:bg-[#1a3a66] hover:text-white",
                    )}
                    aria-pressed={values.cb_person_default_on_file === "N"}
                    onClick={() =>
                      update("cb_person_default_on_file", "N" satisfies DefaultOnFile)
                    }
                  >
                    No
                  </Button>
                  <Button
                    type="button"
                    variant={
                      values.cb_person_default_on_file === "Y" ? "destructive" : "outline"
                    }
                    className="h-11"
                    aria-pressed={values.cb_person_default_on_file === "Y"}
                    onClick={() =>
                      update("cb_person_default_on_file", "Y" satisfies DefaultOnFile)
                    }
                  >
                    Yes
                  </Button>
                </div>
                <FieldError>{errors.cb_person_default_on_file}</FieldError>
              </Field>
              <NumberField
                id="cb_person_cred_hist_length"
                label="History"
                value={values.cb_person_cred_hist_length}
                error={errors.cb_person_cred_hist_length}
                min={0}
                step={1}
                placeholder="Years"
                onChange={(value) => update("cb_person_cred_hist_length", value)}
              />
            </FieldGroup>
          </FieldSet>
        </div>

        <div className="flex flex-col gap-2 border-t px-5 py-4 sm:flex-row sm:px-7">
          <Button type="button" variant="ghost" className="h-11" onClick={loadSample}>
            Fill sample
          </Button>
          <Button type="button" variant="ghost" className="h-11" onClick={clearForm}>
            Clear
          </Button>
          <Button
            type="submit"
            className={cn(
              "h-11 sm:ml-auto sm:min-w-36 bg-[#0d2244] text-white hover:bg-[#1a3a66]",
            )}
            disabled={pending}
          >
            {pending ? (
              <>
                <LoaderCircle className="animate-spin" />
                Scoring
              </>
            ) : (
              "Predict"
            )}
          </Button>
        </div>
        </form>

        {showResults ? (
          <aside className="w-full rounded-2xl border border-[#e3eaf3] bg-gradient-to-b from-white to-[#f6f9fc] p-5 shadow-md sm:p-6 lg:sticky lg:top-24">
            <ResultPanel result={result} error={requestError} pending={pending} />
          </aside>
        ) : null}
      </div>
    </div>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sm font-medium text-muted-foreground">{children}</h2>
}

function ModelStatus({ health }: { health: HealthState }) {
  const offline = health.kind === "offline" || (health.kind === "ready" && !health.modelReady)
  const ready = health.kind === "ready" && health.modelReady
  const label =
    health.kind === "loading" ? "Checking" : offline ? (health.kind === "offline" ? "Offline" : "Not loaded") : "Ready"

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium",
        offline && "bg-rose-100 text-rose-800",
        ready && "bg-emerald-100 text-emerald-800",
        !offline && !ready && "bg-background text-muted-foreground",
      )}
    >
      {ready ? <ShieldCheck className="size-3.5" /> : null}
      {label}
    </span>
  )
}

function NumberField({
  id,
  label,
  value,
  error,
  onChange,
  ...inputProps
}: {
  id: string
  label: string
  value: string
  error?: string
  onChange: (value: string) => void
} & Pick<React.ComponentProps<typeof Input>, "min" | "max" | "step" | "placeholder">) {
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        className={controlClass}
        type="number"
        inputMode="decimal"
        value={value}
        aria-invalid={Boolean(error)}
        onChange={(event) => onChange(event.target.value)}
        {...inputProps}
      />
      <FieldError>{error}</FieldError>
    </Field>
  )
}

function ChoiceField<T extends string>({
  id,
  label,
  placeholder,
  value,
  items,
  error,
  onChange,
}: {
  id: string
  label: string
  placeholder: string
  value: T | ""
  items: Record<T, string>
  error?: string
  onChange: (value: T | "") => void
}) {
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select
        value={value || null}
        items={items}
        onValueChange={(next) => onChange((next ?? "") as T | "")}
      >
        <SelectTrigger
          id={id}
          className={cn(controlClass, "w-full")}
          aria-invalid={Boolean(error)}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {Object.entries(items).map(([itemValue, itemLabel]) => (
            <SelectItem key={itemValue} value={itemValue}>
              {itemLabel as string}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <FieldError>{error}</FieldError>
    </Field>
  )
}

function ResultPanel({
  result,
  error,
  pending,
}: {
  result: PredictionResponse | null
  error: string | null
  pending: boolean
}) {
  if (pending) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <div className="relative flex size-28 items-center justify-center rounded-full border-4 border-[#e8eef5] border-t-[#1a3a66]">
          <LoaderCircle className="size-8 animate-spin text-[#1a3a66]" />
        </div>
        <div>
          <p className="text-sm font-medium text-[#0d2244]">Scoring applicant</p>
          <p className="mt-1 text-xs text-muted-foreground">This usually takes a moment</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col gap-3 py-2">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Result</p>
        <div className="flex gap-2 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <p>{error}</p>
        </div>
      </div>
    )
  }

  if (!result) return null

  const tone = riskTone(result.risk_category)
  const defaultSlice = "#e11d48"
  const nonDefaultSlice = "#0d2244"
  const pieData = [
    { name: "default", label: "Default", value: result.default_probability, fill: defaultSlice },
    {
      name: "safe",
      label: "Non-default",
      value: result.non_default_probability,
      fill: nonDefaultSlice,
    },
  ]
  const chartConfig = {
    default: { label: "Default", color: defaultSlice },
    safe: { label: "Non-default", color: nonDefaultSlice },
  } satisfies ChartConfig

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">Result</p>
          <p className={cn("mt-2 text-sm font-semibold", tone.text)}>{result.risk_category}</p>
        </div>
        <span
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-medium",
            result.prediction_label === "Default"
              ? "bg-rose-100 text-rose-800"
              : "bg-emerald-100 text-emerald-800",
          )}
        >
          {result.prediction_label}
        </span>
      </div>

      <div className="relative mx-auto w-full max-w-[248px]">
        <ChartContainer config={chartConfig} className="aspect-square h-[248px] w-full">
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent nameKey="label" />} />
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="label"
              innerRadius={68}
              outerRadius={98}
              strokeWidth={5}
              stroke="#ffffff"
              paddingAngle={3}
            >
              {pieData.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-1">
          <span className="text-3xl font-semibold tracking-tight text-[#0d2244] tabular-nums">
            {result.default_probability.toFixed(1)}%
          </span>
          <span className="text-xs text-muted-foreground">default</span>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-2.5 text-sm">
        <div className="rounded-xl border border-[#e3eaf3] bg-white px-3 py-2.5 shadow-sm">
          <dt className="text-xs text-muted-foreground">Default</dt>
          <dd className="mt-0.5 font-semibold text-[#0d2244] tabular-nums">
            {result.default_probability.toFixed(1)}%
          </dd>
        </div>
        <div className="rounded-xl border border-[#e3eaf3] bg-white px-3 py-2.5 shadow-sm">
          <dt className="text-xs text-muted-foreground">Non-default</dt>
          <dd className="mt-0.5 font-semibold text-[#0d2244] tabular-nums">
            {result.non_default_probability.toFixed(1)}%
          </dd>
        </div>
      </dl>
    </div>
  )
}

function riskTone(category: string) {
  if (category === "Low Risk") {
    return { text: "text-emerald-700" }
  }
  if (category === "Medium Risk") {
    return { text: "text-amber-700" }
  }
  return { text: "text-rose-700" }
}
