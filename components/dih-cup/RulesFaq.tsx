import { AccordionRows } from "@/components/dih-cup/AccordionRows"
import { Reveal } from "@/components/dih-cup/Reveal"
import type { DihCupEvent } from "@/lib/dih-cup"

type RulesFaqProps = {
  rules: DihCupEvent["rules"]
  faq: DihCupEvent["faq"]
}

export function RulesFaq({ rules, faq }: RulesFaqProps) {
  return (
    <div className="cup-disclosures">
      <section
        id="rules"
        className="cup-section cup-disclosures__section"
        aria-labelledby="rules-heading"
      >
        <div className="cup-shell">
          <Reveal className="cup-section__heading cup-section__heading--split">
            <div>
              <p className="cup-kicker">Competition standards / 02</p>
              <h2 id="rules-heading" className="cup-heading">
                Rules
              </h2>
            </div>
            <p className="cup-section__intro">
              Confirmed information and pending organizer decisions are separated clearly below.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <AccordionRows items={rules} label="Tournament rules" />
          </Reveal>
        </div>
      </section>

      <section
        id="faq"
        className="cup-section cup-disclosures__section"
        aria-labelledby="faq-heading"
      >
        <div className="cup-shell cup-faq__layout">
          <Reveal>
            <p className="cup-kicker">Questions / 03</p>
            <h2 id="faq-heading" className="cup-heading">
              Before
              <br />
              kickoff
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <AccordionRows items={faq} label="Frequently asked questions" />
          </Reveal>
        </div>
      </section>
    </div>
  )
}
