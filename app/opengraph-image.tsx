import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "Vidbloq — The programmable layer for live video";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLORS = {
  bg: "#06080A",
  surface1: "#0E1114",
  surface2: "#161A1F",
  border: "#23282E",
  borderStrong: "#3C444E",
  fg: "#F3F5F7",
  fgMuted: "#8A929B",
  fgDim: "#4D5560",
  accent: "#C8FF3D",
  critical: "#FF4D4D",
  data: "#5BCEDF",
};

async function loadFont(name: string) {
  return readFile(join(process.cwd(), "app", "_fonts", name));
}

export default async function OpengraphImage() {
  const [boldBuf, mediumBuf] = await Promise.all([
    loadFont("HankenGrotesk-Bold.ttf"),
    loadFont("HankenGrotesk-Medium.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          height: "100%",
          backgroundColor: COLORS.bg,
          fontFamily: "Hanken",
          color: COLORS.fg,
          position: "relative",
          padding: "60px 72px",
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -160,
            width: 540,
            height: 540,
            backgroundImage: `radial-gradient(circle, ${COLORS.accent}24 0%, transparent 62%)`,
            display: "flex",
          }}
        />

        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* Wordmark */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: COLORS.accent,
                boxShadow: `0 0 16px 2px ${COLORS.accent}99`,
                display: "flex",
              }}
            />
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: COLORS.fg,
                display: "flex",
              }}
            >
              vidbloq
            </div>
          </div>

          {/* Live pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 14px",
              border: `1px solid ${COLORS.border}`,
              backgroundColor: `${COLORS.surface1}cc`,
              borderRadius: 8,
              fontSize: 18,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: COLORS.critical,
                display: "flex",
              }}
            />
            <div style={{ color: COLORS.fg, display: "flex" }}>Live</div>
            <div style={{ color: COLORS.fgDim, display: "flex" }}>·</div>
            <div style={{ color: COLORS.fgMuted, display: "flex" }}>1,284</div>
          </div>
        </div>

        {/* Eyebrow + hairline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginTop: 64,
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: COLORS.fgDim,
          }}
        >
          <div style={{ display: "flex" }}>v1.0 · in private beta</div>
          <div
            style={{
              display: "flex",
              width: 80,
              height: 1,
              backgroundColor: COLORS.borderStrong,
            }}
          />
        </div>

        {/* Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 22,
            fontSize: 86,
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: "-0.028em",
            color: COLORS.fg,
          }}
        >
          <div style={{ display: "flex" }}>The programmable layer for</div>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span
              style={{
                display: "flex",
                position: "relative",
                color: COLORS.fg,
                borderBottom: `12px solid ${COLORS.accent}40`,
                paddingBottom: 2,
              }}
            >
              live video
            </span>
            <span style={{ display: "flex" }}>.</span>
          </div>
        </div>

        {/* Sub */}
        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 24,
            fontWeight: 500,
            color: COLORS.fgMuted,
            maxWidth: 820,
            lineHeight: 1.4,
          }}
        >
          Stream, transact, automate. Peer-to-peer transactions, AI agents,
          engagement — built in.
        </div>

        {/* Push bottom strip to bottom */}
        <div style={{ display: "flex", flex: 1 }} />

        {/* Signal trace */}
        <div style={{ display: "flex", width: "100%" }}>
          <svg
            width="1056"
            height="20"
            viewBox="0 0 1056 20"
            style={{ display: "flex" }}
          >
            <line
              x1="0"
              y1="10"
              x2="1056"
              y2="10"
              stroke={COLORS.border}
              strokeWidth="1"
              strokeDasharray="2 6"
            />
            <path
              d="M0 10 Q 80 2, 160 10 T 320 10 T 480 10 T 640 10 T 800 10 T 960 10 T 1056 10"
              fill="none"
              stroke={COLORS.accent}
              strokeOpacity="0.9"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {[100, 200, 300, 400, 500, 600, 700, 800, 900, 1000].map((x) => (
              <line
                key={x}
                x1={x}
                y1="7"
                x2={x}
                y2="13"
                stroke={COLORS.borderStrong}
                strokeWidth="1"
              />
            ))}
          </svg>
        </div>

        {/* Bottom meta */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 18,
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: COLORS.fgDim,
          }}
        >
          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ display: "flex" }}>streams</span>
            <span style={{ display: "flex" }}>·</span>
            <span style={{ display: "flex" }}>tokens</span>
            <span style={{ display: "flex" }}>·</span>
            <span style={{ display: "flex" }}>transactions</span>
            <span style={{ display: "flex" }}>·</span>
            <span style={{ display: "flex" }}>agents</span>
            <span style={{ display: "flex" }}>·</span>
            <span style={{ display: "flex" }}>webhooks</span>
          </div>
          <div style={{ display: "flex", color: COLORS.accent }}>
            vidbloq.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Hanken",
          data: mediumBuf,
          style: "normal",
          weight: 500,
        },
        {
          name: "Hanken",
          data: boldBuf,
          style: "normal",
          weight: 700,
        },
      ],
    },
  );
}
