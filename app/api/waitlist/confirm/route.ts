import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(request: Request) {
  const url = new URL(request.url)
  const token = url.searchParams.get("token") || ""
  const fallback = new URL("/en/waitlist?status=invalid", url.origin)

  if (!/^[a-f0-9]{64}$/.test(token)) {
    return NextResponse.redirect(fallback)
  }

  const row = await prisma.waitlistSignup.findUnique({ where: { confirmToken: token } })
  if (!row) return NextResponse.redirect(fallback)

  await prisma.waitlistSignup.update({
    where: { id: row.id },
    data: { confirmedAt: new Date(), unsubscribedAt: null },
  })

  const next = new URL(`/${row.locale}/waitlist?status=confirmed`, url.origin)
  return NextResponse.redirect(next)
}
