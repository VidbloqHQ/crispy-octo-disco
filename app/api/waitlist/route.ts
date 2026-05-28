import { NextResponse, type NextRequest } from "next/server";
import {
  hashIp,
  isRateLimited,
  isValidEmail,
  persist,
  type WaitlistEntry,
} from "@/lib/waitlist";

export const runtime = "nodejs";

interface SuccessResponse {
  ok: true;
}

interface ErrorResponse {
  ok: false;
  error: string;
  code: "invalid_email" | "rate_limited" | "bad_request";
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "0.0.0.0";

  if (isRateLimited(ip)) {
    return NextResponse.json<ErrorResponse>(
      {
        ok: false,
        error: "Please wait a moment before trying again.",
        code: "rate_limited",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json<ErrorResponse>(
      { ok: false, error: "Invalid request body.", code: "bad_request" },
      { status: 400 },
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json<ErrorResponse>(
      { ok: false, error: "Invalid request body.", code: "bad_request" },
      { status: 400 },
    );
  }

  const { email, source, honeypot } = body as {
    email?: unknown;
    source?: unknown;
    honeypot?: unknown;
  };

  // Honeypot — bots fill hidden fields. Silently accept-but-drop.
  if (typeof honeypot === "string" && honeypot.length > 0) {
    return NextResponse.json<SuccessResponse>({ ok: true });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json<ErrorResponse>(
      {
        ok: false,
        error: "That doesn't look like a valid email.",
        code: "invalid_email",
      },
      { status: 400 },
    );
  }

  const entry: WaitlistEntry = {
    email: email.toLowerCase().trim(),
    source: typeof source === "string" ? source : undefined,
    ipHash: hashIp(ip),
    ts: new Date().toISOString(),
    userAgent: req.headers.get("user-agent") ?? undefined,
  };

  await persist(entry);

  return NextResponse.json<SuccessResponse>({ ok: true });
}
