"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import {
  submitDihCupRegistration,
  type RegistrationResult,
} from "@/lib/dih-cup-registration"
import type { DihCupEvent } from "@/lib/dih-cup"

const registrationSchema = z.object({
  teamName: z.string().trim().min(2, "Enter a team name."),
  captainName: z.string().trim().min(2, "Enter the captain's name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+().\-\s]{7,}$/, "Enter a valid phone number."),
  playerRoster: z
    .array(z.string().trim().min(2, "Enter the player's full name."))
    .length(5, "Add exactly five starting players."),
  rulesAccepted: z.boolean().refine((value) => value, {
    message: "Agree to the tournament rules to continue.",
  }),
})

type RegistrationValues = z.infer<typeof registrationSchema>

const DEFAULT_VALUES: RegistrationValues = {
  teamName: "",
  captainName: "",
  email: "",
  phone: "",
  playerRoster: ["", "", "", "", ""],
  rulesAccepted: false,
}

type RegistrationFormProps = {
  registration: DihCupEvent["registration"]
  tournamentDate: string
}

export function RegistrationForm({
  registration,
  tournamentDate,
}: RegistrationFormProps) {
  const [result, setResult] = useState<RegistrationResult | null>(null)
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const onSubmit = async (values: RegistrationValues) => {
    setResult(null)
    const submissionResult = await submitDihCupRegistration({
      teamName: values.teamName,
      captainName: values.captainName,
      email: values.email,
      phone: values.phone,
      playerRoster: values.playerRoster,
      rulesAccepted: values.rulesAccepted,
    })

    if (
      submissionResult.status === "validation_error" ||
      (submissionResult.status === "error" && submissionResult.fieldErrors)
    ) {
      const fieldErrors = submissionResult.fieldErrors ?? {}
      for (const [field, message] of Object.entries(fieldErrors)) {
        if (!message) continue
        setError(field as keyof RegistrationValues, { type: "server", message })
      }
    }

    if (submissionResult.status === "success") {
      reset(DEFAULT_VALUES)
    }

    setResult(submissionResult)
  }

  const statusTone =
    result?.status === "success"
      ? result.waitlisted
        ? "cup-form-status--waitlisted"
        : "cup-form-status--success"
      : result?.status
        ? "cup-form-status--notice"
        : ""

  return (
    <section id="register" className="cup-section cup-register" aria-labelledby="register-heading">
      <div className="cup-shell cup-register__layout">
        <div className="cup-register__intro">
          <p className="cup-kicker">Limited field / Registration</p>
          <h2 id="register-heading" className="cup-heading">
            {registration.heading}
          </h2>
          <p className="cup-section__intro">{registration.intro}</p>
          <dl className="cup-register__meta">
            <div>
              <dt>Registration fee</dt>
              <dd>{registration.fee}</dd>
            </div>
            <div>
              <dt>Tournament date</dt>
              <dd>{tournamentDate}</dd>
            </div>
            <div>
              <dt>Registration deadline</dt>
              <dd>{registration.deadline}</dd>
            </div>
            <div>
              <dt>Payment</dt>
              <dd>
                {registration.paymentUrl ? (
                  <a href={registration.paymentUrl} className="cup-inline-link focus-ring">
                    {registration.paymentLabel}
                  </a>
                ) : (
                  registration.paymentLabel
                )}
              </dd>
            </div>
          </dl>
          <div className="cup-register__notices" aria-labelledby="registration-notices-heading">
            <h3 id="registration-notices-heading" className="cup-register__notices-heading">
              Registration details
            </h3>
            <ul className="cup-register__notice-list">
              {registration.notices.map((notice) => (
                <li
                  className={
                    notice.emphasis
                      ? "cup-register__notice cup-register__notice--important"
                      : "cup-register__notice"
                  }
                  key={notice.id}
                >
                  <span className="cup-register__notice-label">{notice.label}</span>
                  <p>{notice.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form className="cup-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="cup-form__grid">
            <Field
              id="teamName"
              label="Team name"
              error={errors.teamName?.message}
              inputProps={{
                ...register("teamName"),
                autoComplete: "organization",
                placeholder: "Your team name",
              }}
            />
            <Field
              id="captainName"
              label="Captain name"
              error={errors.captainName?.message}
              inputProps={{
                ...register("captainName"),
                autoComplete: "name",
                placeholder: "Team captain",
              }}
            />
            <Field
              id="email"
              label="Email"
              error={errors.email?.message}
              inputProps={{
                ...register("email"),
                type: "email",
                autoComplete: "email",
                placeholder: "captain@email.com",
              }}
            />
            <Field
              id="phone"
              label="Phone number"
              error={errors.phone?.message}
              inputProps={{
                ...register("phone"),
                type: "tel",
                autoComplete: "tel",
                placeholder: "(214) 555-0100",
              }}
            />
          </div>

          <fieldset className="cup-form__roster">
            <legend>Starting roster / 5 players</legend>
            <div className="cup-form__roster-grid">
              {DEFAULT_VALUES.playerRoster.map((_, index) => {
                const error = errors.playerRoster?.[index]?.message
                return (
                  <Field
                    id={`player-${index + 1}`}
                    label={`Player ${index + 1}`}
                    error={error}
                    inputProps={{
                      ...register(`playerRoster.${index}` as const),
                      autoComplete: "off",
                      placeholder: "Full name",
                    }}
                    key={`player-${index + 1}`}
                  />
                )
              })}
            </div>
          </fieldset>

          <label className="cup-checkbox">
            <input type="checkbox" {...register("rulesAccepted")} />
            <span aria-hidden="true" />
            <span>
              I understand the $5-per-player entry fee and agree to organizer updates and the
              final tournament terms.
            </span>
          </label>
          {errors.rulesAccepted?.message ? (
            <p className="cup-field__error" role="alert">
              {errors.rulesAccepted.message}
            </p>
          ) : null}

          {result ? (
            <div className={`cup-form-status ${statusTone}`} role="status">
              <strong>
                {result.status === "success"
                  ? result.waitlisted
                    ? "Waitlist confirmed"
                    : "Registration received"
                  : "Registration update"}
              </strong>
              <p>{result.message}</p>
              {result.status === "success" && result.referenceId ? (
                <p>Reference: {result.referenceId}</p>
              ) : null}
              {result.status === "success" ? (
                <p className="cup-form-status__share">
                  Tell your friends you’re playing in the DIH Cup.
                </p>
              ) : null}
            </div>
          ) : null}

          <button
            type="submit"
            className="cup-button cup-button--light cup-form__submit focus-ring"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting…" : "Register team"}
          </button>
          <p className="cup-form__fine-print">
            One registration covers the full team. Tournament placement is confirmed after
            organizer follow-up.
          </p>
        </form>
      </div>
    </section>
  )
}

type FieldProps = {
  id: string
  label: string
  error?: string
  inputProps: React.InputHTMLAttributes<HTMLInputElement>
}

function Field({ id, label, error, inputProps }: FieldProps) {
  const errorId = `${id}-error`

  return (
    <label className="cup-field" htmlFor={id}>
      <span className="cup-field__label">{label}</span>
      <input
        {...inputProps}
        id={id}
        className="cup-field__input focus-ring"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error ? (
        <span id={errorId} className="cup-field__error">
          {error}
        </span>
      ) : null}
    </label>
  )
}
