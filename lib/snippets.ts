/**
 * All code snippets shown on the landing page.
 * Highlighted at build time by lib/highlight.ts and passed
 * as HTML strings into client components.
 *
 * Keep code accurate and runnable — these are the visitor's
 * first impression of the SDK ergonomics.
 */

export type SnippetLang = "typescript" | "tsx" | "bash";

export interface Snippet {
  lang: SnippetLang;
  code: string;
}

export const SNIPPETS = {
  /* ── Section 03: What you can build ─────────────────────────── */
  "examples.paid": {
    lang: "typescript",
    code: `// 1. Confirm payment on your side
const paid = await db.payments.exists(req.body.bookingId)
if (!paid) return res.status(402).end()

// 2. Mint a Vidbloq token scoped to one room
const { token, url } = await vidbloq.tokens.mint({
  streamId: booking.streamId,
  identity: req.user.id,
  role: 'guest',
  ttl: 60 * 30
})

return res.json({ token, url })`,
  },
  "examples.creator": {
    lang: "tsx",
    code: `import { useTransaction, usePoll } from '@vidbloq/react'

function TipButton({ amount }: { amount: number }) {
  const { tip, status } = useTransaction({ streamId })

  return (
    <button onClick={() => tip({ to: host.wallet, amount })}>
      Tip {amount} USDC
    </button>
  )
}`,
  },
  "examples.show": {
    lang: "typescript",
    code: `// Run a round, then resolve winners
const contest = await vidbloq.contests.create({
  streamId, mode: 'trivia', scoringRules: { ... }
})

vidbloq.contests.on('resolved', async ({ winners }) => {
  for (const w of winners) await payout(w)
})`,
  },

  /* ── Section 04: Primitives ─────────────────────────────────── */
  "primitives.streams": {
    lang: "typescript",
    code: `const stream = await vidbloq.streams.create({
  title: 'Office hours',
  scheduledFor: nextWeek
})`,
  },
  "primitives.tokens": {
    lang: "typescript",
    code: `await vidbloq.tokens.mint({
  streamId, identity, role
})`,
  },
  "primitives.participants": {
    lang: "typescript",
    code: `vidbloq.participants
  .list(streamId)`,
  },
  "primitives.transactions": {
    lang: "typescript",
    code: `const tx = await vidbloq.transactions.create({
  streamId, from: viewer, to: host,
  amount: 5, token: 'USDC'
})`,
  },
  "primitives.agendas": {
    lang: "typescript",
    code: `vidbloq.polls.create({
  streamId, question, options
})`,
  },
  "primitives.recordings": {
    lang: "typescript",
    code: `vidbloq.recordings
  .start(streamId)`,
  },
  "primitives.webhooks": {
    lang: "typescript",
    code: `vidbloq.webhooks.verify(
  body, sig, secret
)`,
  },

  /* ── Section 05: Agents ─────────────────────────────────────── */
  "agents.transcription": {
    lang: "typescript",
    code: `// Live captions, multilingual
await vidbloq.agents.start(
  streamId,
  'transcription',
  { language: 'en', interim: true }
)

// Receive partial results via webhook
vidbloq.webhooks.on(
  'agent.transcription',
  handle
)`,
  },
  "agents.moderation": {
    lang: "typescript",
    code: `// Bring your own classifier
class MyModeration extends Agent {
  async onMessage(m) {
    const verdict = await classify(m.text)
    if (verdict === 'unsafe') {
      await m.delete()
      await this.log(\`removed: \${m.id}\`)
    }
  }
}`,
  },
  "agents.summary": {
    lang: "typescript",
    code: `// Persist streaming summaries
vidbloq.agents.on(
  'summary.update',
  async (summary) => {
    await saveToNotion(summary)
  }
)

// Emitted every ~30s during the call`,
  },

  /* ── Section 06: Developer walkthrough ──────────────────────── */
  "dev.ts.01": { lang: "bash", code: `pnpm add @vidbloq/node` },
  "dev.ts.02": {
    lang: "typescript",
    code: `import { Vidbloq } from '@vidbloq/node'

const vb = new Vidbloq({
  apiKey: process.env.VIDBLOQ_API_KEY!,
  apiSecret: process.env.VIDBLOQ_API_SECRET!
})

const { token, url } = await vb.tokens.mint({
  streamId, identity, role: 'guest'
})`,
  },
  "dev.ts.03": {
    lang: "tsx",
    code: `import { VidbloqRoom } from '@vidbloq/react'

<VidbloqRoom token={token} url={url}>
  <ParticipantGrid />
  <CallControls />
</VidbloqRoom>`,
  },

  "dev.node.01": { lang: "bash", code: `pnpm add @vidbloq/node` },
  "dev.node.02": {
    lang: "typescript",
    code: `import { Vidbloq } from '@vidbloq/node'

// Handles token exchange + rotation internally
const vb = new Vidbloq({
  apiKey: process.env.VIDBLOQ_API_KEY!,
  apiSecret: process.env.VIDBLOQ_API_SECRET!
})`,
  },
  "dev.node.03": {
    lang: "typescript",
    code: `app.post('/api/vidbloq/token', async (req, res) => {
  if (!verifyPayment(req)) return res.sendStatus(402)

  const { token, url } = await vb.tokens.mint({
    streamId: req.body.streamId,
    identity: req.user.id,
    role: 'guest'
  })

  res.json({ token, url })
})`,
  },

  "dev.react.01": { lang: "bash", code: `pnpm add @vidbloq/react` },
  "dev.react.02": {
    lang: "tsx",
    code: `import { VidbloqProvider } from '@vidbloq/react'

<VidbloqProvider
  tokenProvider={async () => {
    const r = await fetch('/api/vidbloq/token')
    return (await r.json()).token
  }}
>
  {children}
</VidbloqProvider>`,
  },
  "dev.react.03": {
    lang: "tsx",
    code: `import { VidbloqRoom, useParticipants } from '@vidbloq/react'

function Call() {
  const { all } = useParticipants()
  return (
    <VidbloqRoom>
      {all.map(p => <ParticipantTile key={p.id} p={p} />)}
    </VidbloqRoom>
  )
}`,
  },
} satisfies Record<string, Snippet>;

export type SnippetKey = keyof typeof SNIPPETS;

/** Strongly-typed shape passed into client components. */
export type HighlightedSnippets = Record<SnippetKey, string>;
