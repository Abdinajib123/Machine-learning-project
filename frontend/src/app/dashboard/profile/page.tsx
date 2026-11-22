"use client"

import { useState } from "react"

import { PageHeader } from "@/components/admin/page-header"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function ProfilePage() {
  const [name, setName] = useState("Admin")
  const [email, setEmail] = useState("admin@credit-risk.local")
  const [role, setRole] = useState("Credit administrator")
  const [saved, setSaved] = useState(false)

  return (
    <div className="flex max-w-xl flex-col gap-5">
      <PageHeader
        title="My profile"
        description="Preview profile. Edits stay on this page until you refresh."
      />
      <section className="flex items-center gap-4 rounded-xl border bg-card p-4">
        <Avatar size="lg">
          <AvatarFallback>{initials(name)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </section>
      <form
        className="flex flex-col gap-4 rounded-xl border bg-card p-4"
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(true)
        }}
      >
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" className="h-9" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" className="h-9" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="role">Role</Label>
          <Input id="role" className="h-9" value={role} onChange={(event) => setRole(event.target.value)} />
        </div>
        <button type="submit" className="h-9 w-fit rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground">
          Save profile
        </button>
        {saved ? <p className="text-sm text-muted-foreground">Updated for this page view only.</p> : null}
      </form>
    </div>
  )
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).slice(0, 2)
  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("") || "AD"
}
