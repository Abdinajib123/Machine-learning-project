import type { Metadata } from "next"

import { LoginScreen } from "@/components/login-screen"

export const metadata: Metadata = {
  title: "Sign in · Credit Risk",
  description: "Sign in to the Credit Risk admin dashboard.",
}

export default function LoginPage() {
  return <LoginScreen />
}
