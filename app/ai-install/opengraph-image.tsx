import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "AI office install in one day";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#FAF8F4";
const INK = "#12110E";
const MUTED = "#5C584F";
const ACCENT = "#1FA7EE";

async function loadFont(family: string, weight: number) {
  const cssRes = await fetch(
    `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&display=swap`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  );
  const css = await cssRes.text();
  const url = css.match(/src: url\((https:[^)]+\.(?:woff2|ttf|otf))\)/)?.[1];
  if (!url) throw new Error(`Font URL not found for ${family} ${weight}`);
  const fontRes = await fetch(url);
  return fontRes.arrayBuffer();
}

export default async function OpengraphImage() {
  const [tightRegular, tightBold, logoBuf] = await Promise.all([
    loadFont("Inter Tight", 500),
    loadFont("Inter Tight", 700),
    readFile(join(process.cwd(), "public/assets/webcheer-wordmark.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logoBuf.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: BG,
          padding: "64px 72px",
          fontFamily: "Inter Tight",
          color: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} alt="WebCheer" height={40} />
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 500,
              color: MUTED,
            }}
          >
            Kitchen and bath remodelers
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              lineHeight: 0.95,
              letterSpacing: -3,
              fontWeight: 700,
            }}
          >
            AI office install in one day
            <span style={{ color: ACCENT }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: MUTED,
            }}
          >
            $4,000 flat
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter Tight", data: tightRegular, weight: 500, style: "normal" },
        { name: "Inter Tight", data: tightBold, weight: 700, style: "normal" },
      ],
    }
  );
}
