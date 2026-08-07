"use client"

import { useEffect, useState } from "react"
import { Check, Heart, LockKeyhole, RotateCcw } from "lucide-react"
import { Reveal } from "@/components/dih-cup/Reveal"
import { bracketRoute, initialMatches, lowerBracket, normalizeMatches, schedule, seededTeams, seeds, upperBracket, type Match } from "@/lib/tournament-bracket"

export function TournamentSchedule({ admin = false }: { admin?: boolean }) {
  const [matches, setMatches] = useState(initialMatches)
  const [version, setVersion] = useState(0)
  const [saving, setSaving] = useState(false)
  const [storageError, setStorageError] = useState<string | null>(null)

  const refresh = async (silent = false) => {
    try {
      const response = await fetch("/api/tournament-state", { cache: "no-store" })
      if (!response.ok) throw new Error("Live bracket updates are temporarily unavailable.")
      const data = await response.json()
      const normalized = normalizeMatches(data.matches)
      if (!normalized || !Number.isInteger(data.version)) throw new Error("The live bracket returned invalid data.")
      setMatches(normalized)
      setVersion(data.version)
      setStorageError(null)
    } catch (error) {
      if (!silent) setStorageError(error instanceof Error ? error.message : "Live bracket updates are temporarily unavailable.")
    }
  }

  useEffect(() => {
    void refresh()
    if (admin) return
    const interval = window.setInterval(() => void refresh(true), 5000)
    return () => window.clearInterval(interval)
  }, [admin])

  const saveMatches = async (next: Match[]) => {
    if (!admin || saving || version < 1) return
    const previous = matches
    setMatches(next)
    setSaving(true)
    setStorageError(null)
    try {
      const response = await fetch("/api/tournament-state", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ matches: next, version }) })
      if (response.status === 401) { window.location.assign("/admin/login"); return }
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || "The bracket could not be saved.")
      const normalized = normalizeMatches(data.matches)
      if (!normalized) throw new Error("The server returned invalid bracket data.")
      setMatches(normalized)
      setVersion(data.version)
    } catch (error) {
      setMatches(previous)
      setStorageError(error instanceof Error ? error.message : "The bracket could not be saved.")
      await refresh(true)
    } finally {
      setSaving(false)
    }
  }

  const completeMatch = (id: number, winner: string) => {
    const match = matches.find((item) => item.id === id)
    if (!match) return
    const loser = match.team1 === winner ? match.team2 : match.team1
    const next = matches.map((item) => item.id === id ? { ...item, winner, completed: true } : { ...item })
    const place = (target: [number, 1 | 2] | undefined, team: string | null) => { if (!target || !team) return; const slot = next.find((item) => item.id === target[0]); if (slot) slot[target[1] === 1 ? "team1" : "team2"] = team }
    place(bracketRoute[id]?.winner, winner)
    place(bracketRoute[id]?.loser, loser)
    void saveMatches(next)
  }

  const reset = () => void saveMatches(initialMatches.map((match) => ({ ...match })))
  const completed = matches.filter((match) => match.completed).length
  const find = (id: number) => matches[id - 1]
  const lossesFor = (team: string) => matches.filter((match) => match.completed && (match.team1 === team || match.team2 === team) && match.winner !== team).length

  return <section id="schedule" className="cup-section cup-schedule" aria-labelledby="schedule-heading"><div className="cup-shell">
    <Reveal className="cup-section__heading cup-section__heading--split"><div><p className="cup-kicker">Tournament tracker / 02</p><h2 id="schedule-heading" className="cup-heading">Live<br />bracket</h2></div><p className="cup-section__intro">The DIH Cup is a double-elimination tournament. Teams remain alive until their second loss.</p></Reveal>
    <Reveal className="dih-live-panel" delay={0.08}><div className="dih-live-panel__top"><div><span className="dih-live-label">Upper + losers bracket</span><span className="dih-live-progress">{completed}/19 matches complete{saving ? " · Saving…" : ""}</span></div>{admin ? <button type="button" className="dih-live-reset" onClick={reset} disabled={saving || version < 1}><RotateCcw size={13} /> Reset</button> : <span className="dih-live-locked"><LockKeyhole size={13} /> Sign-ups closed</span>}</div>{storageError ? <div className="dih-live-error" role="alert">{storageError}</div> : null}
      <div className="dih-team-status"><div className="dih-team-status__heading"><span>Teams</span><span>Lives remaining</span></div><div className="dih-team-status__grid">{seededTeams.map(([team, seed]) => { const losses = Math.min(lossesFor(team), 2); return <div className="dih-team-status__team" key={team}><span className="dih-team-status__seed">{seed}</span><span className="dih-team-status__name">{team}</span><span className="dih-team-status__hearts" aria-label={`${2 - losses} lives remaining`}>{[0, 1].map((heart) => <Heart key={heart} size={15} className={heart < 2 - losses ? "is-live" : "is-lost"} fill={heart < 2 - losses ? "currentColor" : "none"} />)}</span></div> })}</div></div>
      <div className="dih-bracket-label">Upper bracket</div><div className="dih-bracket dih-bracket--upper">{upperBracket.map((column) => <div className={`dih-bracket__column ${column.matches.length > 1 ? "dih-bracket__column--multiple" : ""}`} key={column.label}><p className="dih-bracket__round">{column.label}</p><div className="dih-bracket__matches">{column.matches.map((id) => <MatchCard key={id} match={find(id)} admin={admin} saving={saving} onComplete={completeMatch} />)}</div></div>)}</div>
      <div className="dih-bracket-label dih-bracket-label--losers">Losers bracket</div><div className="dih-bracket dih-bracket--lower">{lowerBracket.map((column) => <div className={`dih-bracket__column ${column.matches.length > 1 ? "dih-bracket__column--multiple" : ""}`} key={column.label}><p className="dih-bracket__round">{column.label}</p><div className="dih-bracket__matches">{column.matches.map((id) => <MatchCard key={id} match={find(id)} admin={admin} saving={saving} onComplete={completeMatch} />)}</div></div>)}</div>
    </Reveal>
    <Reveal className="dih-court-plan" delay={0.12}><div className="cup-section__heading cup-section__heading--split"><div><p className="cup-kicker">Court plan / 03</p><h3 className="cup-heading cup-heading--small">Field<br />schedule</h3></div><p className="cup-section__intro">The live court plan follows the same match numbers as the bracket above.</p></div><div className="dih-table-wrap"><table className="dih-table"><thead><tr><th>Field</th>{schedule.map(([time]) => <th key={time}>{time}</th>)}</tr></thead><tbody>{[1, 2, 3, 4].map((field) => <tr key={field}><th>Field {field}</th>{schedule.map(([time, ...ids]) => { const id = ids[field - 1]; const match = typeof id === "number" ? matches[id - 1] : null; return <td key={`${field}-${time}`}>{match ? <span className={match.completed ? "dih-match dih-match--complete" : "dih-match"}>M{match.id}{match.completed ? " · Final" : ""}</span> : <span className="dih-break">Break</span>}</td> })}</tr>)}</tbody></table></div></Reveal>
  </div></section>
}

function MatchCard({ match, admin, saving, onComplete }: { match: Match; admin: boolean; saving: boolean; onComplete: (id: number, winner: string) => void }) {
  const [winner, setWinner] = useState(match.winner || "")
  useEffect(() => setWinner(match.winner || ""), [match.winner])
  const ready = Boolean(match.team1 && match.team2 && !/^(Winner|Loser|If necessary)/.test(match.team1) && !/^(Winner|Loser|If necessary)/.test(match.team2))
  const TeamRow = ({ team }: { team: string | null }) => <div className={team && match.winner === team ? "dih-team dih-team--winner" : "dih-team"}>{team && seeds[team] ? <span className="dih-team__seed">{seeds[team]}</span> : null}<span className="dih-team__name">{team || "TBD"}</span>{team && match.winner === team ? <Check size={13} /> : null}</div>
  return <article className={`dih-match-card ${match.completed ? "dih-match-card--complete" : ready ? "dih-match-card--ready" : ""}`}><div className="dih-match-card__meta"><span>Match {match.id}</span><span>{match.time}</span></div><TeamRow team={match.team1} /><TeamRow team={match.team2} />{admin && !match.completed && ready ? <div className="dih-match-card__admin"><select aria-label={`Winner for Match ${match.id}`} value={winner} disabled={saving} onChange={(event) => setWinner(event.target.value)}><option value="">Select winner</option><option value={match.team1 || ""}>{match.team1}</option><option value={match.team2 || ""}>{match.team2}</option></select><button type="button" disabled={!winner || saving} onClick={() => onComplete(match.id, winner)}>Mark completed</button></div> : null}</article>
}
