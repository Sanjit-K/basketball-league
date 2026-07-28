import { Reveal } from "@/components/dih-cup/Reveal"

type FormatItem = {
  id: string
  label: string
  value: string
  detail: string
  status: "confirmed" | "tba"
}

type TournamentFormatProps = {
  items: readonly FormatItem[]
}

export function TournamentFormat({ items }: TournamentFormatProps) {
  return (
    <section id="format" className="cup-section cup-format" aria-labelledby="format-heading">
      <div className="cup-shell">
        <Reveal className="cup-section__heading cup-section__heading--split">
          <div>
            <p className="cup-kicker">Match system / 01</p>
            <h2 id="format-heading" className="cup-heading">
              Tournament
              <br />
              format
            </h2>
          </div>
          <p className="cup-section__intro">
            Ten five-player teams will compete in a double-elimination bracket. Final operating
            rules and captain instructions will be shared after registration closes.
          </p>
        </Reveal>

        <Reveal className="cup-scoreboard" delay={0.08}>
          {items.map((item, index) => (
            <article className="cup-scoreboard__row" key={item.id}>
              <span className="cup-scoreboard__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="cup-scoreboard__label">{item.label}</h3>
                <p className="cup-scoreboard__value">
                  {item.value}
                  {item.status === "tba" ? <span className="cup-status">Pending</span> : null}
                </p>
              </div>
              <p className="cup-scoreboard__note">{item.detail}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
