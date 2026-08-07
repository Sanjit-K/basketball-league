import { CupFooter } from "@/components/dih-cup/CupFooter"
import { CupHero } from "@/components/dih-cup/CupHero"
import { CupNav } from "@/components/dih-cup/CupNav"
import { RegistrationForm } from "@/components/dih-cup/RegistrationForm"
import { TournamentSchedule } from "@/components/dih-cup/TournamentSchedule"
import { dihCupEvent } from "@/lib/dih-cup"

export default function Home() {
  return (
    <div className="cup-page">
      <CupNav navigation={dihCupEvent.navigation} />
      <main>
        <CupHero event={dihCupEvent} />
        <section className="cup-alert-section" aria-label="Heat advisory">
          <div className="cup-shell cup-alert">
            <div className="cup-alert__mark">!</div>
            <div>
              <p className="cup-kicker">Heat advisory / Game day</p>
              <h2>Bring water.</h2>
              <p>It will be very hot at the fields. Hydrate before you arrive and bring enough water for your team throughout the tournament.</p>
            </div>
          </div>
        </section>
        <TournamentSchedule />
        <RegistrationForm
          registration={dihCupEvent.registration}
          tournamentDate={dihCupEvent.date}
        />
      </main>
      <CupFooter footer={dihCupEvent.footer} />
    </div>
  )
}
