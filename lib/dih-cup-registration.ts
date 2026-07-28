export interface RegistrationPayload {
  teamName: string
  captainName: string
  email: string
  phone: string
  playerRoster: string[]
  rulesAccepted: boolean
}

type RegistrationField = keyof RegistrationPayload

export type RegistrationResult =
  | {
      status: "success"
      message: string
      referenceId?: string
      registrationStatus?: string
      waitlisted?: boolean
    }
  | {
      status: "not_configured"
      message: string
    }
  | {
      status: "validation_error"
      message: string
      fieldErrors: Partial<Record<RegistrationField, string>>
    }
  | {
      status: "error"
      message: string
      httpStatus?: number
      fieldErrors?: Partial<Record<RegistrationField, string>>
    }

export interface SubmitDihCupRegistrationOptions {
  endpoint?: string
  signal?: AbortSignal
  fetcher?: typeof fetch
}

const configuredEndpoint =
  process.env.NEXT_PUBLIC_DIH_CUP_REGISTRATION_ENDPOINT?.trim() ||
  "/api/dih-cup-registration"

export function validateRegistration(
  payload: RegistrationPayload,
): Partial<Record<RegistrationField, string>> {
  const fieldErrors: Partial<Record<RegistrationField, string>> = {}

  if (!payload.teamName.trim()) {
    fieldErrors.teamName = "Enter a team name."
  }

  if (!payload.captainName.trim()) {
    fieldErrors.captainName = "Enter the captain's name."
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    fieldErrors.email = "Enter a valid email address."
  }

  if (!payload.phone.trim()) {
    fieldErrors.phone = "Enter a phone number."
  }

  const namedPlayers = Array.isArray(payload.playerRoster)
    ? payload.playerRoster.filter((player) => player.trim())
    : []

  if (namedPlayers.length !== 5) {
    fieldErrors.playerRoster = "Add all five players to the roster."
  }

  if (!payload.rulesAccepted) {
    fieldErrors.rulesAccepted = "Agree to the tournament rules to continue."
  }

  return fieldErrors
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function getMessage(value: unknown): string | undefined {
  if (!isRecord(value) || typeof value.message !== "string") {
    return undefined
  }

  const message = value.message.trim()
  return message || undefined
}

function getReferenceId(value: unknown): string | undefined {
  if (!isRecord(value)) {
    return undefined
  }

  const candidate = value.referenceId ?? value.id
  return typeof candidate === "string" && candidate.trim()
    ? candidate.trim()
    : undefined
}

function getRegistrationStatus(value: unknown): string | undefined {
  if (!isRecord(value) || typeof value.registrationStatus !== "string") {
    return undefined
  }

  const status = value.registrationStatus.trim()
  return status || undefined
}

function getWaitlisted(value: unknown): boolean {
  return isRecord(value) && value.waitlisted === true
}

function getFieldErrors(
  value: unknown,
): Partial<Record<RegistrationField, string>> | undefined {
  if (!isRecord(value) || !isRecord(value.fieldErrors)) {
    return undefined
  }

  const validFields: RegistrationField[] = [
    "teamName",
    "captainName",
    "email",
    "phone",
    "playerRoster",
    "rulesAccepted",
  ]
  const fieldErrors: Partial<Record<RegistrationField, string>> = {}

  for (const field of validFields) {
    const error = value.fieldErrors[field]
    if (typeof error === "string" && error.trim()) {
      fieldErrors[field] = error.trim()
    }
  }

  return Object.keys(fieldErrors).length ? fieldErrors : undefined
}

async function readResponseBody(response: Response): Promise<unknown> {
  if (response.status === 204) {
    return undefined
  }

  const contentType = response.headers.get("content-type") ?? ""

  try {
    if (contentType.includes("application/json")) {
      return await response.json()
    }

    const text = await response.text()
    return text ? { message: text } : undefined
  } catch {
    return undefined
  }
}

/**
 * Sends a DIH Cup registration to an explicitly configured integration.
 *
 * Configure `NEXT_PUBLIC_DIH_CUP_REGISTRATION_ENDPOINT`, or pass an endpoint
 * directly. With neither configured, this returns `not_configured` and makes no
 * network request.
 */
export async function submitDihCupRegistration(
  payload: RegistrationPayload,
  options: SubmitDihCupRegistrationOptions = {},
): Promise<RegistrationResult> {
  const fieldErrors = validateRegistration(payload)

  if (Object.keys(fieldErrors).length) {
    return {
      status: "validation_error",
      message: "Check the highlighted registration fields.",
      fieldErrors,
    }
  }

  const endpoint = (options.endpoint ?? configuredEndpoint)?.trim()

  if (!endpoint) {
    return {
      status: "not_configured",
      message:
        "Online registration is not connected yet. Please check back or contact the tournament organizer.",
    }
  }

  const normalizedPayload: RegistrationPayload = {
    teamName: payload.teamName.trim(),
    captainName: payload.captainName.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    playerRoster: payload.playerRoster
      .map((player) => player.trim())
      .filter(Boolean),
    rulesAccepted: payload.rulesAccepted,
  }

  try {
    const response = await (options.fetcher ?? fetch)(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(normalizedPayload),
      signal: options.signal,
    })
    const responseBody = await readResponseBody(response)

    if (!response.ok) {
      return {
        status: "error",
        message:
          getMessage(responseBody) ??
          `Registration could not be submitted (HTTP ${response.status}).`,
        httpStatus: response.status,
        fieldErrors: getFieldErrors(responseBody),
      }
    }

    return {
      status: "success",
      message:
        getMessage(responseBody) ??
        "Your registration was submitted to the tournament organizer.",
      referenceId: getReferenceId(responseBody),
      registrationStatus: getRegistrationStatus(responseBody),
      waitlisted: getWaitlisted(responseBody),
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        status: "error",
        message: "Registration submission was cancelled.",
      }
    }

    return {
      status: "error",
      message:
        "Registration could not be submitted. Check your connection and try again.",
    }
  }
}
