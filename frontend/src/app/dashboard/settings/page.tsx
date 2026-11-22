"use client"

import { useState } from "react"

import { PageHeader } from "@/components/admin/page-header"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function SettingsPage() {
  const [org, setOrg] = useState("Credit Risk Desk")
  const [compact, setCompact] = useState(true)
  const [saved, setSaved] = useState(false)

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Settings"
        description="Local preview controls. Nothing here is saved to a server."
      />
      <div className="grid gap-3 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold">General</h3>
          <Label htmlFor="org" className="mt-4">Workspace name</Label>
          <Input id="org" className="mt-2 h-9" value={org} onChange={(event) => setOrg(event.target.value)} />
        </section>
        <section className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold">Admin management</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            One preview administrator is shown. Adding accounts is not connected.
          </p>
          <p className="mt-3 text-sm">Admin · Credit administrator</p>
        </section>
        <section className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold">Model information</h3>
          <dl className="mt-3 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Selected model</dt>
              <dd>Gradient Boosting</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Artifact</dt>
              <dd>credit_risk_model.joblib</dd>
            </div>
          </dl>
        </section>
        <section className="rounded-xl border bg-card p-4">
          <h3 className="text-sm font-semibold">Application preferences</h3>
          <label className="mt-4 flex items-center gap-2 text-sm">
            <Checkbox checked={compact} onCheckedChange={(checked) => setCompact(checked === true)} />
            Compact tables
          </label>
          <p className="mt-2 text-xs text-muted-foreground">
            {compact ? "Compact spacing is selected in this session." : "Comfortable spacing is selected in this session."}
          </p>
        </section>
      </div>
      <button
        type="button"
        className="h-9 w-fit rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground"
        onClick={() => setSaved(true)}
      >
        Save in this session
      </button>
      {saved ? (
        <p className="text-sm text-muted-foreground">Kept in this page only. Refreshing clears it.</p>
      ) : null}
    </div>
  )
}
