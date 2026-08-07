import { NextRequest } from "next/server"
import { hasAdminSession } from "@/lib/admin-auth"
import { getServerSupabase } from "@/lib/supabase-server"
import { initialMatches, normalizeMatches, tournamentId } from "@/lib/tournament-bracket"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

const noStore = { "Cache-Control": "no-store, max-age=0" }

export async function GET() {
  const supabase = getServerSupabase()
  if (!supabase) return Response.json({ message: "Tournament storage is not configured." }, { status: 503, headers: noStore })
  const { data, error } = await supabase.from("tournament_state").select("matches, version, updated_at").eq("id", tournamentId).maybeSingle()
  if (error) return Response.json({ message: "Tournament storage is unavailable." }, { status: 503, headers: noStore })
  if (data) return Response.json(data, { headers: noStore })

  const initial = { id: tournamentId, matches: initialMatches, version: 1 }
  const { data: created, error: createError } = await supabase.from("tournament_state").upsert(initial, { onConflict: "id" }).select("matches, version, updated_at").single()
  if (createError) return Response.json({ message: "Tournament storage could not be initialized." }, { status: 503, headers: noStore })
  return Response.json(created, { headers: noStore })
}

export async function PATCH(request: NextRequest) {
  if (!(await hasAdminSession())) return Response.json({ message: "Unauthorized." }, { status: 401, headers: noStore })
  const supabase = getServerSupabase()
  if (!supabase) return Response.json({ message: "Tournament storage is not configured." }, { status: 503, headers: noStore })
  const body = await request.json().catch(() => null)
  const matches = normalizeMatches(body?.matches)
  const version = Number(body?.version)
  if (!matches || !Number.isInteger(version) || version < 1) return Response.json({ message: "Invalid tournament state." }, { status: 400, headers: noStore })

  const { data, error } = await supabase.from("tournament_state").update({ matches, version: version + 1, updated_at: new Date().toISOString() }).eq("id", tournamentId).eq("version", version).select("matches, version, updated_at").maybeSingle()
  if (error) return Response.json({ message: "Tournament state could not be saved." }, { status: 503, headers: noStore })
  if (!data) return Response.json({ message: "The bracket changed elsewhere. Refresh and try again." }, { status: 409, headers: noStore })
  return Response.json(data, { headers: noStore })
}
