import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const getSupabase = () => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
};

// GET request to fetch specific team stats
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ teamname: string }> }
) {
  try {
    const { teamname: teamNameParam } = await params;
    const supabase = getSupabase();
    if (!supabase) {
      return NextResponse.json({ error: 'Supabase env not configured' }, { status: 500 });
    }
    if (!teamNameParam) {
      return NextResponse.json({ error: 'Team name is required' }, { status: 400 });
    }

    const teamname = decodeURIComponent(teamNameParam).toLowerCase();

    let { data: team, error } = await supabase
      .from('teams')
      .select('*')
      .ilike('name', teamname) // Case-insensitive match
      .single(); // Ensure only one team is returned

    if (error || !team) {
      return NextResponse.json({ error: 'Team not found' }, { status: 404 });
    }

    return NextResponse.json(team, { status: 200 });

  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
