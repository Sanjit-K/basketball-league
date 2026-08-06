import { CupFooter } from "@/components/dih-cup/CupFooter"
import { CupHero } from "@/components/dih-cup/CupHero"
import { CupNav } from "@/components/dih-cup/CupNav"
import { RegistrationForm } from "@/components/dih-cup/RegistrationForm"
import { TournamentFormat } from "@/components/dih-cup/TournamentFormat"
import { TournamentSchedule } from "@/components/dih-cup/TournamentSchedule"
import { dihCupEvent } from "@/lib/dih-cup"

export default function Home() {
  return (
    <div className="cup-page">
      <CupNav navigation={dihCupEvent.navigation} />
      <main>
        <CupHero event={dihCupEvent} />
        <TournamentFormat items={dihCupEvent.format} />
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
