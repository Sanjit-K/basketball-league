export const runtime = "nodejs"

export async function POST() {
  return Response.json(
    { message: "Registration is closed for this tournament." },
    { status: 410 },
  )
}
