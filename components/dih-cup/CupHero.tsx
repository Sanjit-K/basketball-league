import Image from "next/image"
import Link from "next/link"
import { Countdown } from "@/components/dih-cup/Countdown"
import type { DihCupEvent } from "@/lib/dih-cup"

type CupHeroProps = {
  event: DihCupEvent
}

export function CupHero({ event }: CupHeroProps) {
  return (
    <section id="top" className="cup-hero" aria-labelledby="cup-title">
      <div className="cup-hero__scanlines" aria-hidden="true" />
      <div className="cup-hero__grain" aria-hidden="true" />
      <div className="cup-shell cup-hero__layout">
        <div className="cup-hero__title-block">
          <h1 id="cup-title" className="cup-title" aria-label={event.name}>
            {event.titleStack.map((line) => (
              <span
                className={line === "DIH" ? "cup-title__line cup-title__line--main" : "cup-title__line"}
                key={line}
              >
                {line}
              </span>
            ))}
          </h1>
          <div className="cup-hero__angled-copy" aria-hidden="true">
            {event.hero.angledCopy.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>

        <div className="cup-hero__player" aria-hidden="true">
          <div className="cup-hero__player-shift cup-hero__player-shift--red" />
          <div className="cup-hero__player-shift cup-hero__player-shift--blue" />
          <Image
            src={event.hero.image.src}
            alt=""
            fill
            priority
            sizes="(max-width: 767px) 92vw, (max-width: 1199px) 62vw, 52vw"
            className="cup-hero__player-image"
          />
          <div className="cup-hero__pixel-fragments" />
        </div>

        <div className="cup-hero__info">
          <dl className="cup-detail-list">
            {event.details.map((detail) => (
              <div className="cup-detail-list__item" key={detail.id}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="cup-hero__actions">
          <div className="cup-button-row">
            <Link href={event.hero.primaryCta.href} className="cup-button cup-button--light focus-ring">
              {event.hero.primaryCta.label}
            </Link>
            <Link href={event.hero.secondaryCta.href} className="cup-button cup-button--ghost focus-ring">
              {event.hero.secondaryCta.label}
            </Link>
          </div>
          <div className="cup-hero__countdown">
            <p className="cup-kicker">Kickoff in</p>
            <Countdown target={event.startsAt} />
          </div>
        </div>

        <Link
          href="/map-dih.png"
          target="_blank"
          className="cup-hero__parking focus-ring"
          aria-label="Open the full parking map"
        >
          <Image
            src="/map-dih.png"
            alt="Parking east of Daffron Elementary School with tournament fields south of the lot"
            width={968}
            height={707}
            sizes="(max-width: 620px) 42vw, 160px"
          />
          <span className="cup-hero__parking-copy">
            <span className="cup-kicker">Game day arrival</span>
            <strong>Park here</strong>
            <span>East of Daffron Elementary, off Lorimar Drive. Tap for the full map.</span>
          </span>
        </Link>

        <p className="cup-hero__edition" aria-hidden="true">
          DIH / 2026 / PRESTON MEADOW
        </p>
      </div>
    </section>
  )
}
