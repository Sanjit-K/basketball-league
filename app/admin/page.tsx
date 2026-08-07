import Link from "next/link"
import { redirect } from "next/navigation"
import { CupNav } from "@/components/dih-cup/CupNav"
import { TournamentSchedule } from "@/components/dih-cup/TournamentSchedule"
import { dihCupEvent } from "@/lib/dih-cup"
import { hasAdminSession } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

export default async function AdminPage() {
  if (!(await hasAdminSession())) redirect("/admin/login")
  return <div className="cup-page"><CupNav navigation={dihCupEvent.navigation} /><main><div className="cup-shell dih-admin-heading"><p className="cup-kicker">DIH Cup / Admin</p><h1 className="cup-heading">Update<br />the bracket</h1><div className="dih-admin-heading__actions"><Link href="/" className="cup-inline-link">← Public bracket</Link><form action="/api/admin/logout" method="post"><button type="submit" className="cup-inline-link">Log out</button></form></div></div><TournamentSchedule admin /></main></div>
}
