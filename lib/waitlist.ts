import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Lightweight waitlist storage.
 *
 * Current implementation: JSON-Lines file at .data/waitlist.jsonl.
 * Good for dev + early-stage production.
 *
 * SWAP HERE when ready: replace `persist` body with
 *   - Resend audiences API call (await resend.contacts.create(...))
 *   - Postgres insert
 *   - Vercel KV / Upstash Redis push
 */

const DATA_DIR = path.join(process.cwd(), ".data");
const FILE_PATH = path.join(DATA_DIR, "waitlist.jsonl");

export interface WaitlistEntry {
  email: string;
  source?: string;
  ipHash?: string;
  ts: string; // ISO timestamp
  userAgent?: string;
}

export function isValidEmail(input: unknown): input is string {
  if (typeof input !== "string") return false;
  if (input.length > 254) return false;
  // Conservative — good enough; full RFC validation is overkill here.
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input);
}

async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // ignore — read-only filesystems will fall back to console below
  }
}

/**
 * Append an entry. Returns true if persisted, false if storage failed
 * (we still return success to the user — their entry is logged either way).
 */
export async function persist(entry: WaitlistEntry): Promise<boolean> {
  await ensureDataDir();
  try {
    await fs.appendFile(FILE_PATH, JSON.stringify(entry) + "\n", "utf8");
    return true;
  } catch (err) {
    // Production fallback: just log it. Operator can scrape from logs until
    // they wire up a real backend.
    console.error("[waitlist] persist failed, logging instead:", err);
    console.log("[waitlist]", JSON.stringify(entry));
    return false;
  }
}

/* ── Tiny in-memory rate limiter ──
   Maps client IP → last submission timestamp. Resets on cold start.
   Sufficient to stop accidental double-submits and trivial abuse. */

const lastSubmitByIp = new Map<string, number>();
const RATE_LIMIT_MS = 10_000;

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const last = lastSubmitByIp.get(ip);
  if (last && now - last < RATE_LIMIT_MS) return true;
  lastSubmitByIp.set(ip, now);

  // Garbage-collect old entries occasionally
  if (lastSubmitByIp.size > 1000) {
    for (const [k, t] of lastSubmitByIp) {
      if (now - t > 60 * 60 * 1000) lastSubmitByIp.delete(k);
    }
  }
  return false;
}

export function hashIp(ip: string): string {
  // Deterministic short hash so we can dedupe without storing raw IPs.
  // Not cryptographically secure — fine for waitlist analytics.
  let h = 5381;
  for (let i = 0; i < ip.length; i++) h = (h * 33) ^ ip.charCodeAt(i);
  return (h >>> 0).toString(36);
}
