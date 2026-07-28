import { Reveal } from "@/components/dih-cup/Reveal"

type ScheduleItem = {
  id: string
  time: string
  label: string
  detail: string
  status: "confirmed" | "tba"
}

type ScheduleTimelineProps = {
  items: readonly ScheduleItem[]
}

export function ScheduleTimeline({ items }: ScheduleTimelineProps) {
  return (
    <section id="schedule" className="cup-section cup-schedule" aria-labelledby="schedule-heading">
      <div className="cup-shell cup-schedule__layout">
        <Reveal className="cup-schedule__header">
          <p className="cup-kicker">August 7 / Preston Meadow</p>
          <h2 id="schedule-heading" className="cup-heading">
            Matchday
            <br />
            schedule
          </h2>
          <p className="cup-section__intro">
            Preliminary timing. Final match windows will be issued with the completed bracket.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <ol className="cup-timeline">
            {items.map((item, index) => (
              <li className="cup-timeline__item" key={item.id}>
                <span className="cup-timeline__marker" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <time className="cup-timeline__time">
                  {item.time}
                </time>
                <div className="cup-timeline__content">
                  <h3>{item.label}</h3>
                  <p>{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
