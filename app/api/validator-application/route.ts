import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { normalizeEmail } from "@/lib/email"
import { clientIp, rateLimit } from "@/lib/rate-limit"
import { logger } from "@/lib/logger"

function field(value: unknown, max: number): string {
  if (typeof value !== "string") return ""
  return value.trim().slice(0, max)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = field(body?.name, 200)
    const email = normalizeEmail(body?.email)
    const serverSpecs = field(body?.serverSpecs, 4000)
    const connectionSpeed = field(body?.connectionSpeed, 200)
    const location = field(body?.location, 200)

    if (!name || !email || !serverSpecs || !connectionSpeed || !location) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const ip = clientIp(request)
    if (!rateLimit(`validator:${ip}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    const existing = await prisma.validatorApplication.findUnique({ where: { email } })
    if (existing && existing.status === "pending") {
      return NextResponse.json({ error: "You already have a pending application" }, { status: 400 })
    }

    if (existing) {
      await prisma.validatorApplication.update({
        where: { email },
        data: { name, serverSpecs, connectionSpeed, location, status: "pending" },
      })
    } else {
      await prisma.validatorApplication.create({
        data: { name, email, serverSpecs, connectionSpeed, location, status: "pending" },
      })
    }

    return NextResponse.json({ message: "Application submitted successfully" })
  } catch (error) {
    logger.error("Error processing validator application", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
