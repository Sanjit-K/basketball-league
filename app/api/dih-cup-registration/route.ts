import {
  validateRegistration,
  type RegistrationPayload,
} from "@/lib/dih-cup-registration"

export const runtime = "nodejs"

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
      signal: AbortSignal.timeout(15_000),
    })

    const webhookResult = (await webhookResponse
      .json()
      .catch(() => null)) as WebhookResult | null

    if (!webhookResponse.ok || webhookResult?.ok === false) {
      return Response.json(
        {
          message:
            webhookResult?.message ??
            "Google Sheets could not save this registration.",
          fieldErrors: webhookResult?.fieldErrors,
        },
        {
          status: webhookResponse.ok
            ? normalizeStatus(webhookResult?.status)
            : webhookResponse.status,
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
  } catch {
    return Response.json(
      {
        message:
          "Google Sheets could not be reached. Please try again.",
      },
      { status: 502 },
    )
  }
}
