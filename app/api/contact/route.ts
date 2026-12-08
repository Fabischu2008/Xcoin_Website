import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { normalizeEmail } from "@/lib/email"
import { clientIp, rateLimit } from "@/lib/rate-limit"
import { logger } from "@/lib/logger"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = typeof body?.name === "string" ? body.name.trim() : ""
    const email = normalizeEmail(body?.email)
    const message = typeof body?.message === "string" ? body.message.trim() : ""

    if (!name || name.length > 200 || !email || !message || message.length > 5000) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const ip = clientIp(request)
    if (!rateLimit(`contact:${ip}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 })
    }

    await prisma.contact.create({ data: { name, email, message } })
    return NextResponse.json({ message: "Message received successfully" })
  } catch (error) {
    logger.error("Error processing contact form", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
