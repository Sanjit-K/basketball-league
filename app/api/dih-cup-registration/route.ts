import {
  validateRegistration,
  type RegistrationPayload,
} from "@/lib/dih-cup-registration"

export const runtime = "nodejs"
export const maxDuration = 60

const GOOGLE_SHEETS_TIMEOUT_MS = 45_000

type WebhookResult = {
  ok?: boolean
  message?: string
  referenceId?: string
  status?: number
  fieldErrors?: Partial<Record<keyof RegistrationPayload, string>>
}

function normalizePayload(value: unknown): RegistrationPayload | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null
  }

  const body = value as Record<string, unknown>

  return {
    teamName: typeof body.teamName === "string" ? body.teamName : "",
    captainName: typeof body.captainName === "string" ? body.captainName : "",
    email: typeof body.email === "string" ? body.email : "",
    phone: typeof body.phone === "string" ? body.phone : "",
    playerRoster: Array.isArray(body.playerRoster)
      ? body.playerRoster.map((player) =>
          typeof player === "string" ? player : "",
        )
      : [],
    rulesAccepted: body.rulesAccepted === true,
  }
}

function normalizeStatus(value: unknown): number {
  return typeof value === "number" && value >= 400 && value <= 599
    ? value
    : 502
}

export async function POST(request: Request) {
  let requestBody: unknown

  try {
    requestBody = await request.json()
  } catch {
    return Response.json(
      { message: "Registration data must be valid JSON." },
      { status: 400 },
    )
  }

  const payload = normalizePayload(requestBody)

  if (!payload) {
    return Response.json(
      { message: "Registration data is required." },
      { status: 400 },
    )
  }

  const fieldErrors = validateRegistration(payload)

  if (Object.keys(fieldErrors).length) {
    return Response.json(
      {
        message: "Check the highlighted registration fields.",
        fieldErrors,
      },
      { status: 400 },
    )
  }

  const webhookUrl =
    process.env.DIH_CUP_GOOGLE_SHEETS_WEBHOOK_URL?.trim()

  if (!webhookUrl) {
    return Response.json(
      {
        message:
          "Google Sheets registration storage is not connected yet.",
      },
      { status: 503 },
    )
  }

  const normalizedPayload: RegistrationPayload = {
    teamName: payload.teamName.trim(),
    captainName: payload.captainName.trim(),
    email: payload.email.trim().toLowerCase(),
    phone: payload.phone.trim(),
    playerRoster: payload.playerRoster.map((player) => player.trim()),
    rulesAccepted: payload.rulesAccepted,
  }

  const requestStartedAt = Date.now()

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...normalizedPayload,
        webhookSecret:
          process.env.DIH_CUP_GOOGLE_SHEETS_WEBHOOK_SECRET ?? "",
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(GOOGLE_SHEETS_TIMEOUT_MS),
    })

    const acceptedByGoogle =
      webhookResponse.status === 302 || webhookResponse.status === 303

    console.info("[dih-cup-registration] Google Sheets responded", {
      acceptedByGoogle,
      durationMs: Date.now() - requestStartedAt,
      status: webhookResponse.status,
    })

    if (acceptedByGoogle) {
      return Response.json(
        {
          message: "Your team registration was saved.",
        },
        { status: 201 },
      )
    }

    const webhookResult = (await webhookResponse
      .json()
      .catch(() => null)) as WebhookResult | null
    const responseStatus = webhookResponse.ok
      ? webhookResult?.ok === false
        ? normalizeStatus(webhookResult.status)
        : webhookResponse.status
      : webhookResponse.status

    if (responseStatus === 409) {
      return Response.json(
        {
          message:
            "This team is already recorded in the registration sheet. No further submission is needed.",
          referenceId: webhookResult?.referenceId,
        },
        { status: 200 },
      )
    }

    if (!webhookResponse.ok || webhookResult?.ok === false) {
      return Response.json(
        {
          message:
            webhookResult?.message ??
            "Google Sheets could not save this registration.",
          fieldErrors: webhookResult?.fieldErrors,
        },
        {
          status: responseStatus,
        },
      )
    }

    return Response.json(
      {
        message:
          webhookResult?.message ??
          "Your team registration was saved.",
        referenceId: webhookResult?.referenceId,
      },
      { status: 201 },
    )
  } catch (error) {
    const errorName = error instanceof Error ? error.name : "UnknownError"
    const timedOut =
      errorName === "TimeoutError" || errorName === "AbortError"

    console.error("[dih-cup-registration] Google Sheets request failed", {
      durationMs: Date.now() - requestStartedAt,
      errorName,
    })

    return Response.json(
      {
        message: timedOut
          ? "Google Sheets is taking longer than expected to confirm this registration. It may already be saved, so please check with the organizer before submitting again."
          : "Google Sheets could not be reached. Please check your connection and try again.",
      },
      { status: 502 },
    )
  }
}
