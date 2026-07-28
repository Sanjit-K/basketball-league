import {
  validateRegistration,
  type RegistrationPayload,
} from "@/lib/dih-cup-registration"
import { randomUUID } from "node:crypto"

export const runtime = "nodejs"
export const maxDuration = 60

const GOOGLE_SHEETS_TIMEOUT_MS = 45_000
const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzaOvBDvTUjI_wZSGievnjG-VRDMNhr3UY5peBiJCcqo07B8pLBjmlELBI3VjBiU0-B4Q/exec"

type WebhookResult = {
  ok?: boolean
  message?: string
  referenceId?: string
  registrationStatus?: string
  waitlisted?: boolean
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

function isWebhookResult(value: unknown): value is WebhookResult {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

async function readWebhookResult(
  response: Response,
): Promise<WebhookResult | null> {
  const value = await response.json().catch(() => null)
  return isWebhookResult(value) ? value : null
}

function successResponse(
  result: WebhookResult | null,
  fallbackReferenceId: string,
) {
  const waitlisted =
    result?.waitlisted === true ||
    result?.registrationStatus?.trim().toLowerCase() === "waitlisted"

  return Response.json(
    {
      message:
        result?.message ??
        (waitlisted
          ? "Your team has been added to the DIH Cup waitlist."
          : "Your team registration was saved."),
      referenceId: result?.referenceId ?? fallbackReferenceId,
      registrationStatus:
        result?.registrationStatus ?? (waitlisted ? "Waitlisted" : "Pending"),
      waitlisted,
    },
    { status: 201 },
  )
}

async function lookupSavedRegistration(
  webhookUrl: string,
  referenceId: string,
  signal: AbortSignal,
): Promise<WebhookResult | null> {
  try {
    const statusUrl = new URL(webhookUrl)
    statusUrl.searchParams.set("action", "status")
    statusUrl.searchParams.set("referenceId", referenceId)

    const webhookSecret =
      process.env.DIH_CUP_GOOGLE_SHEETS_WEBHOOK_SECRET?.trim()

    if (webhookSecret) {
      statusUrl.searchParams.set("webhookSecret", webhookSecret)
    }

    const response = await fetch(statusUrl, {
      cache: "no-store",
      redirect: "follow",
      signal,
    })
    const result = await readWebhookResult(response)

    return response.ok && result?.ok !== false ? result : null
  } catch {
    return null
  }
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
    process.env.DIH_CUP_GOOGLE_SHEETS_WEBHOOK_URL?.trim() ||
    DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL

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
  const referenceId = `DIH-${randomUUID().slice(0, 8).toUpperCase()}`
  const requestSignal = AbortSignal.timeout(GOOGLE_SHEETS_TIMEOUT_MS)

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
        referenceId,
        submittedAt: new Date().toISOString(),
      }),
      cache: "no-store",
      redirect: "manual",
      signal: requestSignal,
    })

    const acceptedByGoogle =
      webhookResponse.status === 302 || webhookResponse.status === 303

    console.info("[dih-cup-registration] Google Sheets responded", {
      acceptedByGoogle,
      durationMs: Date.now() - requestStartedAt,
      status: webhookResponse.status,
    })

    if (acceptedByGoogle) {
      const savedRegistration = await lookupSavedRegistration(
        webhookUrl,
        referenceId,
        requestSignal,
      )

      return successResponse(savedRegistration, referenceId)
    }

    const webhookResult = await readWebhookResult(webhookResponse)
    const responseStatus = webhookResponse.ok
      ? webhookResult?.ok === false
        ? normalizeStatus(webhookResult.status)
        : webhookResponse.status
      : webhookResponse.status

    if (responseStatus === 409) {
      return successResponse(
        {
          ...webhookResult,
          message:
            webhookResult?.message ??
            "This team is already recorded in the registration sheet. No further submission is needed.",
        },
        referenceId,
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

    return successResponse(webhookResult, referenceId)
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
