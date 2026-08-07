export type Match = { id: number; time: string; field: number | null; team1: string | null; team2: string | null; winner: string | null; completed: boolean }

export const tournamentId = "dih-2026"

export const schedule = [["4:30–4:50", 1, 2, 3, 4], ["4:50–5:05", null, null, null, null], ["5:05–5:25", 5, 6, 7, 8], ["5:25–5:40", null, null, null, null], ["5:40–6:00", 9, 10, 11, 12], ["6:00–6:15", null, null, null, null], ["6:15–6:35", 13, 14, 16, null], ["6:35–6:50", null, null, null, null], ["6:50–7:10", 15, 17, null, null], ["7:10–7:25", null, null, null, null], ["7:25–7:45", 18, null, null, null], ["7:45–8:05", 19, null, null, null]] as const

const times: Record<number, string> = Object.fromEntries(schedule.flatMap(([time, ...ids]) => ids.filter(Boolean).map((id) => [id, time])))
const fields: Record<number, number> = Object.fromEntries(schedule.flatMap(([, ...ids]) => ids.map((id, field) => id ? [id, field + 1] : null).filter(Boolean) as Array<[number, number]>))
const opening: Array<[string | null, string | null]> = [
  ["Cards FC", "Neegy"], ["Tiki Tiki Avengers", "Squad FC"], ["Team Tackett", "Real Jasper CC"], ["Super Striker", "The Knights"],
  ["Blyat", "Winner of 1"], ["Sporting Beverley SC", "Winner of 2"], ["Loser of 3", "Loser of 2"], ["Loser of 4", "Loser of 1"],
  ["Loser of 6", "Winner of 7"], ["Loser of 5", "Winner of 8"], ["Winner of 5", "Winner of 3"], ["Winner of 6", "Winner of 4"],
  ["Loser of 11", "Winner of 10"], ["Loser of 12", "Winner of 9"], ["Winner of 13", "Winner of 14"], ["Winner of 11", "Winner of 12"],
  ["Loser of upper bracket", "Winner of 15"], ["Winner of upper bracket", "Winner of loser bracket"], ["Winner of 18", "Loser of 18"],
]

export const initialMatches: Match[] = opening.map(([team1, team2], index) => ({ id: index + 1, time: times[index + 1] || "—", field: fields[index + 1] || null, team1, team2, winner: null, completed: false }))
export const seeds: Record<string, number> = { Blyat: 1, "Sporting Beverley SC": 2, "Super Striker": 3, "Team Tackett": 4, "Real Jasper CC": 5, "The Knights": 6, "Tiki Tiki Avengers": 7, "Cards FC": 8, Neegy: 9, "Squad FC": 10 }
export const seededTeams = Object.entries(seeds).sort(([, a], [, b]) => a - b)
export const upperBracket = [{ label: "Round 1", matches: [1, 2] }, { label: "Round 2", matches: [5, 3, 6, 4] }, { label: "Round 3", matches: [11, 12] }, { label: "Upper Final", matches: [16] }, { label: "Grand Final", matches: [18] }, { label: "If Necessary", matches: [19] }]
export const lowerBracket = [{ label: "Losers Round 1", matches: [8, 7] }, { label: "Losers Round 2", matches: [10, 9] }, { label: "Losers Round 3", matches: [13, 14] }, { label: "Losers Round 4", matches: [15] }, { label: "Losers Final", matches: [17] }]
export const bracketRoute: Record<number, { winner?: [number, 1 | 2]; loser?: [number, 1 | 2] }> = {
  1: { winner: [5, 2], loser: [8, 2] }, 2: { winner: [6, 2], loser: [7, 2] }, 3: { winner: [11, 2], loser: [7, 1] }, 4: { winner: [12, 2], loser: [8, 1] },
  5: { winner: [11, 1], loser: [10, 1] }, 6: { winner: [12, 1], loser: [9, 1] }, 7: { winner: [9, 2] }, 8: { winner: [10, 2] }, 9: { winner: [14, 2] }, 10: { winner: [13, 2] },
  11: { winner: [16, 1], loser: [13, 1] }, 12: { winner: [16, 2], loser: [14, 1] }, 13: { winner: [15, 1] }, 14: { winner: [15, 2] },
  15: { winner: [17, 2] }, 16: { winner: [18, 1], loser: [17, 1] }, 17: { winner: [18, 2] }, 18: { winner: [19, 1], loser: [19, 2] },
}

export function normalizeMatches(value: unknown): Match[] | null {
  if (!Array.isArray(value) || value.length !== initialMatches.length) return null
  const normalized = value.map((item, index) => {
    if (!item || typeof item !== "object") return null
    const match = item as Record<string, unknown>
    if (match.id !== index + 1) return null
    const stringOrNull = (field: unknown) => typeof field === "string" ? field.slice(0, 100) : field === null ? null : undefined
    const team1 = stringOrNull(match.team1); const team2 = stringOrNull(match.team2); const winner = stringOrNull(match.winner)
    if (team1 === undefined || team2 === undefined || winner === undefined || typeof match.completed !== "boolean") return null
    return { ...initialMatches[index], team1, team2, winner, completed: match.completed }
  })
  return normalized.every(Boolean) ? normalized as Match[] : null
}
