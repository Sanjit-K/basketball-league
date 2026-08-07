import { redirect } from "next/navigation"
import { hasAdminSession, isAdminAuthConfigured } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await hasAdminSession()) redirect("/admin")
  const { error } = await searchParams
  const configured = isAdminAuthConfigured()

  return <main className="cup-page dih-admin-login"><div className="dih-admin-login__panel"><p className="cup-kicker">DIH Cup / Restricted</p><h1 className="cup-heading">Admin<br />access</h1><p className="cup-section__intro">Enter the tournament administrator password to update results.</p>{!configured ? <div className="dih-admin-login__error" role="alert">Admin access is locked until the server security variables are configured.</div> : null}{error ? <div className="dih-admin-login__error" role="alert">{error === "rate" ? "Too many attempts. Wait 15 minutes and try again." : "Incorrect password."}</div> : null}<form action="/api/admin/login" method="post" className="dih-admin-login__form"><label htmlFor="admin-password">Password</label><input id="admin-password" name="password" type="password" autoComplete="current-password" required disabled={!configured} /><button type="submit" className="cup-button cup-button--light" disabled={!configured}>Unlock admin</button></form><a href="/" className="cup-inline-link">← Return to public bracket</a></div></main>
}
