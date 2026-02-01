import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const getSupabase = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
};

export async function POST(request: NextRequest) {
  try {
    const supabase = getSupabase();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase env not configured" }, { status: 500 });
    }
    const body = await request.json();
    const teamName = String(body.team_name || "").trim();
    const player1Instagram = String(body.player1_instagram || "").trim();
    const player2Instagram = String(body.player2_instagram || "").trim();
    const needsRackets = Boolean(body.needs_rackets);

    if (!teamName || !player1Instagram || !player2Instagram) {
      return NextResponse.json(
        { error: "Team name and both Instagram handles are required." },
        { status: 400 }
      );
    }

    const { error } = await supabase.from("pickleball_signups").insert({
      team_name: teamName,
      player1_instagram: player1Instagram,
      player2_instagram: player2Instagram,
      needs_rackets: needsRackets,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
