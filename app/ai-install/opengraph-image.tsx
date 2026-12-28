import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const alt = "The 1-Day In-Office AI Install for Remodelers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#F1ECE3";
const INK = "#14130F";
const INK_2 = "rgba(20, 19, 15, 0.7)";
const ACCENT = "#1FA7EE";

async function loadFont(family: string, weight: number, italic = false) {
  const variant = italic ? `ital,wght@1,${weight}` : `wght@${weight}`;
  const cssRes = await fetch(
    `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:${variant}&display=swap`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  );
  const css = await cssRes.text();
  const url = css.match(/src: url\((https:[^)]+\.(?:woff2|ttf|otf))\)/)?.[1];
  if (!url) throw new Error(`Font URL not found for ${family} ${weight}`);
  const fontRes = await fetch(url);
  return fontRes.arrayBuffer();
}

export default async function OpengraphImage() {
  const [interRegular, interMedium, instrumentItalic, logoBuf] =
    await Promise.all([
      loadFont("Inter", 400),
      loadFont("Inter", 500),
      loadFont("Instrument Serif", 400, true),
      readFile(join(process.cwd(), "public/assets/webcheer-media-mark.png")),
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
          fontFamily: "Inter",
          color: INK,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoSrc}
            alt="WebCheer Media"
            width={56}
            height={56}
            style={{ borderRadius: 12 }}
          />
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 28,
            maxWidth: 980,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: 0.2,
              color: INK_2,
            }}
          >
            For kitchen and bath remodelers
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 64,
              lineHeight: 1.05,
              letterSpacing: -2.2,
              fontWeight: 500,
              gap: 8,
            }}
          >
            <div style={{ display: "flex" }}>The 1-Day In-Office</div>
            <div
              style={{
                display: "flex",
                fontFamily: "Instrument Serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: ACCENT,
                letterSpacing: -1.8,
              }}
            >
              AI Install
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.35,
              color: INK_2,
              maxWidth: 860,
            }}
          >
            Installed live at your desk. Lead replies, estimate follow-ups, and a
            daily briefing running before James leaves.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interRegular, weight: 400, style: "normal" },
        { name: "Inter", data: interMedium, weight: 500, style: "normal" },
        {
          name: "Instrument Serif",
          data: instrumentItalic,
          weight: 400,
          style: "italic",
        },
      ],
    }
  );
}
