"use client"

import { useEffect, useState } from "react"

type CountdownProps = {
  target: string
}

type TimeRemaining = {
  days: number
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

const EMPTY_TIME: TimeRemaining = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  expired: false,
}

function getTimeRemaining(target: string): TimeRemaining {
  const difference = new Date(target).getTime() - Date.now()

  if (difference <= 0) {
    return { ...EMPTY_TIME, expired: true }
  }

  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
    expired: false,
  }
}

const UNITS: Array<{ key: keyof Omit<TimeRemaining, "expired">; label: string }> = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Min" },
  { key: "seconds", label: "Sec" },
]

export function Countdown({ target }: CountdownProps) {
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null)

  useEffect(() => {
    const update = () => setRemaining(getTimeRemaining(target))
    update()
    const interval = window.setInterval(update, 1_000)
    return () => window.clearInterval(interval)
  }, [target])

  if (remaining?.expired) {
    return (
      <div className="cup-countdown cup-countdown--expired" role="timer">
        Event day
      </div>
    )
  }

  return (
    <div className="cup-countdown" role="timer">
      <p className="sr-only">Countdown to The DIH Cup on August 7, 2026.</p>
      <div className="cup-countdown__grid" aria-hidden="true">
        {UNITS.map(({ key, label }) => (
          <div className="cup-countdown__unit" key={key}>
            <span className="cup-countdown__value">
              {remaining ? String(remaining[key]).padStart(2, "0") : "--"}
            </span>
            <span className="cup-countdown__label">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
