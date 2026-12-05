const STORAGE_KEY = "credit-risk-user"
const COOKIE = "credit-risk-session"

export function saveSession(user: unknown) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  document.cookie = `${COOKIE}=1; Path=/; SameSite=Lax`
}

export function clearSession() {
  sessionStorage.removeItem(STORAGE_KEY)
  document.cookie = `${COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
}
