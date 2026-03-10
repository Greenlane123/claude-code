import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { updateSession } from "@/lib/supabase/middleware"

const RATE_LIMIT_MAP = new Map()
const BLOCKED_IPS = new Set()
const SUSPICIOUS_PATTERNS = [
  /script/i,
  /javascript/i,
  /vbscript/i,
  /onload/i,
  /onerror/i,
  /onclick/i,
  /<iframe/i,
  /<object/i,
  /<embed/i,
  /eval\(/i,
  /document\.cookie/i,
  /window\.location/i,
  /alert\(/i,
  /confirm\(/i,
  /prompt\(/i,
  /\.\.\/\.\.\//,
  /union.*select/i,
  /drop.*table/i,
  /insert.*into/i,
  /delete.*from/i,
]

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")
  const realIP = request.headers.get("x-real-ip")

  if (forwarded) {
    return forwarded.split(",")[0].trim()
  }

  if (realIP) {
    return realIP
  }

  return "unknown"
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const windowMs = 15 * 60 * 1000 // 15 minutes
  const maxRequests = 100 // Max requests per window

  if (!RATE_LIMIT_MAP.has(ip)) {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetTime: now + windowMs })
    return false
  }

  const limit = RATE_LIMIT_MAP.get(ip)

  if (now > limit.resetTime) {
    RATE_LIMIT_MAP.set(ip, { count: 1, resetTime: now + windowMs })
    return false
  }

  if (limit.count >= maxRequests) {
    return true
  }

  limit.count++
  return false
}

function containsSuspiciousContent(url: string, headers: Headers): boolean {
  const urlLower = url.toLowerCase()
  const userAgent = headers.get("user-agent")?.toLowerCase() || ""

  // Check for suspicious patterns in URL
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (pattern.test(urlLower)) {
      return true
    }
  }

  // Check for suspicious user agents
  const suspiciousAgents = ["sqlmap", "nikto", "nmap", "masscan", "nessus"]
  if (suspiciousAgents.some((agent) => userAgent.includes(agent))) {
    return true
  }

  return false
}

export async function middleware(request: NextRequest) {
  const ip = getClientIP(request)
  const url = request.url

  // Block known malicious IPs
  if (BLOCKED_IPS.has(ip)) {
    return new NextResponse("Access Denied", { status: 403 })
  }

  // Rate limiting
  if (isRateLimited(ip)) {
    BLOCKED_IPS.add(ip) // Temporarily block IP after rate limit exceeded
    setTimeout(() => BLOCKED_IPS.delete(ip), 60 * 60 * 1000) // Unblock after 1 hour
    return new NextResponse("Rate Limit Exceeded", { status: 429 })
  }

  // Check for suspicious content
  if (containsSuspiciousContent(url, request.headers)) {
    BLOCKED_IPS.add(ip)
    console.log(`[SECURITY] Blocked suspicious request from ${ip}: ${url}`)
    return new NextResponse("Suspicious Activity Detected", { status: 403 })
  }

  const supabaseResponse = await updateSession(request)

  // If Supabase middleware returned a redirect, use that
  if (supabaseResponse.status === 307 || supabaseResponse.status === 308) {
    return supabaseResponse
  }

  // Add security headers to response
  const response = supabaseResponse

  // Additional security headers
  response.headers.set("X-Robots-Tag", "index, follow")
  response.headers.set("X-DNS-Prefetch-Control", "off")
  response.headers.set("X-Download-Options", "noopen")
  response.headers.set("X-Permitted-Cross-Domain-Policies", "none")

  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
