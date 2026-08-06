import { Reveal } from "@/components/dih-cup/Reveal"

const challongeTournamentUrl = "https://challonge.com/go78dd5h"
const challongeEmbedUrl = `${challongeTournamentUrl}/module`

export function TournamentSchedule() {
  return (
    <section
      id="schedule"
      className="cup-section cup-schedule"
      aria-labelledby="schedule-heading"
    >
      <div className="cup-shell">
        <Reveal className="cup-section__heading cup-section__heading--split">
          <div>
            <p className="cup-kicker">Tournament tracker / 02</p>
            <h2 id="schedule-heading" className="cup-heading">
              Live
              <br />
              schedule
            </h2>
          </div>
          <p className="cup-section__intro">
            Follow matchups, start times, and results as the DIH Cup bracket progresses.
          </p>
        </Reveal>

        <Reveal className="cup-schedule-embed" delay={0.08}>
          <iframe
            src={challongeEmbedUrl}
            title="DIH Cup tournament schedule and bracket"
            width="100%"
            height="500"
            frameBorder="0"
            scrolling="auto"
            loading="lazy"
          />
          <p className="cup-schedule-embed__fallback">
            Having trouble viewing the schedule?{" "}
            <a
              href={challongeTournamentUrl}
              target="_blank"
              rel="noreferrer"
              className="cup-inline-link focus-ring"
            >
              Open the full bracket on Challonge
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
