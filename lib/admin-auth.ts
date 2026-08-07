import { createHash, createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

export const ADMIN_COOKIE_NAME = "dih_admin_session"
export const ADMIN_SESSION_SECONDS = 60 * 60 * 8

function safeEqual(left: string, right: string) {
  const a = createHash("sha256").update(left).digest()
  const b = createHash("sha256").update(right).digest()
  return timingSafeEqual(a, b)
}

function sessionSecret() {
  return process.env.DIH_ADMIN_SESSION_SECRET?.trim() || ""
}

export function isAdminAuthConfigured() {
  return Boolean((process.env.DIH_ADMIN_PASSWORD?.trim().length || 0) >= 8 && sessionSecret().length >= 32)
}

export function verifyAdminPassword(candidate: string) {
  const expected = process.env.DIH_ADMIN_PASSWORD?.trim() || ""
  return isAdminAuthConfigured() && safeEqual(candidate, expected)
}

function signature(payload: string) {
  return createHmac("sha256", sessionSecret()).update(payload).digest("base64url")
}

export function createAdminSessionToken() {
  const expiresAt = Math.floor(Date.now() / 1000) + ADMIN_SESSION_SECONDS
  const payload = `v1.${expiresAt}`
  return `${payload}.${signature(payload)}`
}

export function verifyAdminSessionToken(token?: string) {
  if (!token || !isAdminAuthConfigured()) return false
  const parts = token.split(".")
  if (parts.length !== 3 || parts[0] !== "v1") return false
  const payload = `${parts[0]}.${parts[1]}`
  const expiresAt = Number(parts[1])
  return Number.isFinite(expiresAt) && expiresAt > Math.floor(Date.now() / 1000) && safeEqual(parts[2], signature(payload))
}

export async function hasAdminSession() {
  const cookieStore = await cookies()
  return verifyAdminSessionToken(cookieStore.get(ADMIN_COOKIE_NAME)?.value)
}
