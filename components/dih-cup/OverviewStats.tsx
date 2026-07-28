import { Reveal } from "@/components/dih-cup/Reveal"

type OverviewItem = {
  value: string
  label: string
  detail: string
}

type OverviewStatsProps = {
  items: readonly OverviewItem[]
}

export function OverviewStats({ items }: OverviewStatsProps) {
  return (
    <section id="overview" className="cup-section cup-overview" aria-labelledby="overview-heading">
      <div className="cup-shell">
        <Reveal className="cup-section__heading">
          <p className="cup-kicker">Tournament overview</p>
          <h2 id="overview-heading" className="cup-heading">
            One night.
            <br />
            Every touch matters.
          </h2>
          <p className="cup-section__intro">
            A compact, competitive soccer tournament built for teams ready to move fast and play
            under pressure.
          </p>
        </Reveal>

        <Reveal className="cup-stat-grid" delay={0.08}>
          {items.map((item) => (
            <div className="cup-stat" key={`${item.value}-${item.label}`}>
              <strong className="cup-stat__value">{item.value}</strong>
              <span className="cup-stat__label">{item.label}</span>
              <span className="cup-stat__note">{item.detail}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
