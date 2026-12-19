"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import { ClipboardList, Eye, EyeOff, Gauge, History, LockKeyhole, ShieldCheck } from "lucide-react"

import { login } from "@/api/axios"
import { saveSession } from "@/lib/session"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

function gridLines() {
  const lines: string[] = []
  const rows = 18
  const cols = 22

  for (let row = 0; row <= rows; row += 1) {
    const y = (row / rows) * 100
    const bow = Math.sin((row / rows) * Math.PI) * 7
    lines.push(`M 0 ${y.toFixed(2)} Q 48 ${(y + bow).toFixed(2)} 100 ${(y - bow * 0.35).toFixed(2)}`)
  }

  for (let col = 0; col <= cols; col += 1) {
    const start = (col / cols) * 78 + 4
    const end = (col / cols) * 118 - 12
    const mid = (start + end) / 2 + (col / cols - 0.45) * 6
    lines.push(`M ${start.toFixed(2)} 0 Q ${mid.toFixed(2)} 52 ${end.toFixed(2)} 100`)
  }

  return lines
}

const GRID_LINES = gridLines()

function errorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const detail = error.response?.data?.detail
    if (typeof detail === "string" && detail.trim()) return detail
  }
  return "Could not reach the sign-in service."
}

export function LoginScreen() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPending(true)
    setError(null)
    try {
      const { data } = await login({ email: email.trim(), password })
      saveSession(data)
      router.push("/dashboard")
    } catch (loginError) {
      setError(errorMessage(loginError))
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-[1.05fr_0.95fr]">
      <aside className="relative hidden overflow-hidden bg-[#071633] lg:block">
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {GRID_LINES.map((line) => (
            <path key={line} d={line} fill="none" stroke="#6ea0d8" strokeOpacity="0.28" strokeWidth="0.1" />
          ))}
        </svg>
        <div className="relative z-10 flex h-full items-center px-14 text-white">
          <div className="w-full max-w-xl">
            <div className="inline-flex items-center gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <ShieldCheck className="size-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">Credit Risk</span>
            </div>
            <p className="mt-10 text-xs font-medium tracking-[0.22em] text-[#d6e6ff]">ADMIN</p>
            <h1 className="mt-3 max-w-md text-4xl leading-[1.15] font-semibold tracking-tight">
              Review every applicant from one calm desk.
            </h1>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
              Scores, history, and the people who can open this dashboard live in one place.
            </p>
            <ul className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: ClipboardList, title: "Each application", detail: "One clear score" },
                { icon: Gauge, title: "Risk band", detail: "Low to high" },
                { icon: History, title: "Past scores", detail: "Stay on this desk" },
              ].map((item) => (
                <li key={item.title} className="rounded-2xl bg-[#1a3a66]/45 px-3 py-3 text-white">
                  <item.icon className="size-4 text-white" />
                  <span className="mt-3 block text-sm font-medium leading-5">{item.title}</span>
                  <span className="mt-1 block text-xs text-white/75">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      <main className="flex items-center justify-center bg-[oklch(0.975_0.006_250)] px-5 py-10">
        <div className="w-full max-w-[26rem]">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-[#0d2244] text-white">
              <ShieldCheck className="size-5" />
            </span>
            <span className="text-base font-semibold text-[#0d2244]">Credit Risk</span>
          </div>

          <p className="text-sm font-medium text-[#1a3a66]">Welcome back</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0d2244]">Sign in</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Use the email and password for your admin account.
          </p>

          <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                required
                placeholder="you@bank.com"
                className="h-11 bg-white px-3"
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  required
                  placeholder="Your password"
                  className="h-11 bg-white px-3 pr-11"
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-[#1a3a66] hover:bg-[#e7eef8]"
                  onClick={() => setShowPassword((current) => !current)}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {error ? (
              <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}

            <Button
              type="submit"
              disabled={pending}
              className="h-11 bg-[#1a3a66] text-white hover:bg-[#0d2244]"
            >
              <LockKeyhole />
              {pending ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link href="/" className="font-medium text-[#1a3a66] underline-offset-4 hover:underline">
              ← Back to home
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
