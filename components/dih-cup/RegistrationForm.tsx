import type { DihCupEvent } from "@/lib/dih-cup"

type RegistrationFormProps = { registration: DihCupEvent["registration"]; tournamentDate: string }

export function RegistrationForm({ registration, tournamentDate }: RegistrationFormProps) {
  return (
    <section id="register" className="cup-section cup-register" aria-labelledby="register-heading">
      <div className="cup-shell cup-register__layout">
        <div className="cup-register__intro">
          <p className="cup-kicker">Limited field / Registration</p>
          <h2 id="register-heading" className="cup-heading">Registration closed</h2>
          <p className="cup-section__intro">The DIH Cup field is locked. Follow the live bracket for matchups, results, and advancement.</p>
          <dl className="cup-register__meta">
            <div><dt>Tournament date</dt><dd>{tournamentDate}</dd></div>
            <div><dt>Field status</dt><dd>Bracket finalized</dd></div>
            <div><dt>Payment</dt><dd>{registration.paymentLabel}</dd></div>
          </dl>
        </div>
        <div className="cup-form-status cup-form-status--notice"><strong>Sign-ups are closed</strong><p>Check back during the tournament for live updates.</p></div>
      </div>
    </section>
  )
}
