import { NextRequest, NextResponse } from "next/server"
import { ADMIN_COOKIE_NAME, ADMIN_SESSION_SECONDS, createAdminSessionToken, isAdminAuthConfigured, verifyAdminPassword } from "@/lib/admin-auth"

export const runtime = "nodejs"

const attempts = new Map<string, { count: number; resetAt: number }>()
const WINDOW_MS = 15 * 60 * 1000
const MAX_ATTEMPTS = 5

export async function POST(request: NextRequest) {
  const baseUrl = new URL(request.url)
  const loginUrl = new URL("/admin/login", baseUrl)
  if (!isAdminAuthConfigured()) return NextResponse.redirect(loginUrl, 303)

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  const now = Date.now()
  const current = attempts.get(ip)
  const record = !current || current.resetAt <= now ? { count: 0, resetAt: now + WINDOW_MS } : current
  if (record.count >= MAX_ATTEMPTS) {
    loginUrl.searchParams.set("error", "rate")
    return NextResponse.redirect(loginUrl, 303)
  }

  const form = await request.formData()
  const password = String(form.get("password") || "")
  if (!verifyAdminPassword(password)) {
    attempts.set(ip, { ...record, count: record.count + 1 })
    loginUrl.searchParams.set("error", record.count + 1 >= MAX_ATTEMPTS ? "rate" : "invalid")
    return NextResponse.redirect(loginUrl, 303)
  }

  attempts.delete(ip)
  const response = NextResponse.redirect(new URL("/admin", baseUrl), 303)
  response.cookies.set(ADMIN_COOKIE_NAME, createAdminSessionToken(), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: ADMIN_SESSION_SECONDS })
  return response
}
