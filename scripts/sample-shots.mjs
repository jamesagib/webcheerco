// Captures the ad screenshots and scroll recordings of the sample studio
// sites into docs/sample-site/. Dev-only: nothing here ships with the site.
//
//   npm run build && npx next start -p 4391      (in one terminal)
//   npm i --no-save playwright-core              (once; not added to package.json)
//   npx playwright-core install chromium         (once, if no browser is cached)
//   node scripts/sample-shots.mjs                (add --no-video to skip the MP4s)
//
// The ad captures leave out the fixed "Sample site" label; the label stays on
// the pages themselves. Pass --with-pill to keep it in frame.
//
// Recordings need ffmpeg on the PATH. BASE_URL overrides the default
// http://localhost:4391. Captures must come from a production build so no
// dev overlay is in frame.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromium, devices } from "playwright-core";

const BASE = process.env.BASE_URL ?? "http://localhost:4391";
const OUT = path.resolve("docs/sample-site");
const VIDEO = !process.argv.includes("--no-video");
const WITH_PILL = process.argv.includes("--with-pill");
const MAX_BYTES = 1.9 * 1024 * 1024;

// File-name prefix -> route slug.
const STUDIOS = { lash: "lash-brow", hair: "hair-color" };

const PHONE = { width: 390, height: 844 };
const mobile = (viewport, deviceScaleFactor) => ({
  ...devices["iPhone 13"], // touch, mobile user agent
  viewport,
  screen: viewport,
  deviceScaleFactor,
});

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: process.env.SHOTS_CHANNEL });

/** Loads a page and waits for fonts, images, scroll reveals and the hero animation. */
async function open(context, url) {
  const page = await context.newPage();
  await page.goto(BASE + url, { waitUntil: "networkidle" });
  if (!WITH_PILL) await page.addStyleTag({ content: "[data-sample-pill]{display:none!important}" });
  await page.evaluate(() => document.fonts.ready);
  await jump(page, 0);
  return page;
}

/** Scrolls without smooth scrolling, then lets lazy images and reveals settle. */
async function jump(page, y) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForFunction(() =>
    [...document.images].every((i) => {
      const r = i.getBoundingClientRect();
      // Lazy images that are off screen or not rendered have not been requested yet.
      return i.complete || r.width === 0 || r.bottom < 0 || r.top > window.innerHeight;
    }),
  );
  await page.waitForTimeout(1100);
}

/** Walks the whole page once so every lazy image has loaded and every section has revealed. */
async function warm(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 400) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.waitForTimeout(120);
  }
  await jump(page, 0);
}

/** Writes a PNG, or a JPEG with the same name stem when the PNG is over the size limit. */
async function save(target, stem, options = {}) {
  const png = path.join(OUT, `${stem}.png`);
  const jpg = path.join(OUT, `${stem}.jpg`);
  fs.rmSync(png, { force: true });
  fs.rmSync(jpg, { force: true });
  await target.screenshot({ path: png, ...options });
  let file = png;
  if (fs.statSync(png).size > MAX_BYTES) {
    fs.rmSync(png);
    await target.screenshot({ path: jpg, type: "jpeg", quality: 90, ...options });
    file = jpg;
  }
  const kb = Math.round(fs.statSync(file).size / 1024);
  console.log(`${path.basename(file)}  ${kb} KB${kb * 1024 > MAX_BYTES ? "  (over 1.9 MB)" : ""}`);
}

// ---- Compositing: done in the browser, so no image library is needed ----

const composer = await (await browser.newContext({ deviceScaleFactor: 1 })).newPage();

/**
 * Places one or two phone screens on a flat canvas inside a plain drawn
 * frame: a dark rounded rectangle with a thin bezel and nothing else.
 */
async function framed(stem, width, height, screens) {
  const gap = screens.length === 1 ? 0 : Math.round(width * 0.05);
  const margin = Math.round(width * 0.05);
  const bezel = 12;
  // The largest frame that fits the canvas with even margins.
  const fitW = (width - margin * 2 - gap * (screens.length - 1)) / screens.length;
  const fitH = height - margin * 2;
  const ratio = PHONE.width / PHONE.height;
  const screenH = Math.floor(Math.min(fitH - bezel * 2, (fitW - bezel * 2) / ratio));
  const screenW = Math.round(screenH * ratio);

  await composer.setViewportSize({ width, height });
  await composer.setContent(`<!DOCTYPE html><style>
    html,body{margin:0;height:100%}
    body{display:flex;align-items:center;justify-content:center;gap:${gap}px;background:#E7E4DF}
    .frame{padding:${bezel}px;border-radius:${Math.round(screenW * 0.13)}px;background:#1C1C1E;box-shadow:0 30px 60px -30px rgb(0 0 0 / .45)}
    img{display:block;width:${screenW}px;height:${screenH}px;border-radius:${Math.round(screenW * 0.13) - bezel}px}
  </style>${screens.map((b) => `<div class="frame"><img src="data:image/png;base64,${b.toString("base64")}"></div>`).join("")}`);
  await composer.waitForFunction(() => [...document.images].every((i) => i.complete));
  await save(composer, stem);
}

/** Scales a capture to an exact canvas size. */
async function scaled(stem, size, buffer) {
  await composer.setViewportSize({ width: size, height: size });
  await composer.setContent(
    `<!DOCTYPE html><body style="margin:0"><img style="display:block;width:${size}px;height:${size}px" src="data:image/png;base64,${buffer.toString("base64")}">`,
  );
  await composer.waitForFunction(() => [...document.images].every((i) => i.complete));
  await save(composer, stem);
}

// ---- Scroll recordings: one screenshot per frame, encoded with ffmpeg ----

async function record(stem, url, seconds) {
  const fps = 30;
  const context = await browser.newContext(mobile({ width: 360, height: 640 }, 3)); // 1080x1920
  const page = await open(context, url);
  await warm(page);
  const distance = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "sample-shots-"));
  const frames = Math.round(seconds * fps);
  const hold = Math.round(0.8 * fps); // still at the top and at the end
  const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

  for (let i = 0; i < frames; i++) {
    const t = Math.min(1, Math.max(0, (i - hold) / (frames - hold * 2)));
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), Math.round(ease(t) * distance));
    await page.screenshot({ path: path.join(dir, `${String(i).padStart(4, "0")}.jpg`), type: "jpeg", quality: 92 });
  }
  await context.close();

  const file = path.join(OUT, `${stem}.mp4`);
  execFileSync(
    "ffmpeg",
    ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(dir, "%04d.jpg"),
      "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "slow", "-movflags", "+faststart", file],
    { stdio: "inherit" },
  );
  fs.rmSync(dir, { recursive: true });
  console.log(`${path.basename(file)}  ${(fs.statSync(file).size / 1024 / 1024).toFixed(1)} MB`);
}

// ---- The shot list ----

for (const [studio, slug] of Object.entries(STUDIOS)) {
  const after = `/sample/${slug}`;
  const before = `${after}/before`;

  // Phone, top of page, at 3x so the framed versions stay sharp.
  const phone = await browser.newContext(mobile(PHONE, 3));
  const beforePage = await open(phone, before);
  const beforeTop = await beforePage.screenshot();
  const afterPage = await open(phone, after);
  await warm(afterPage);
  const afterTop = await afterPage.screenshot();

  for (const [w, h] of [[1080, 1080], [1080, 1920]]) {
    await framed(`${studio}-before-mobile-framed-${w}x${h}`, w, h, [beforeTop]);
    await framed(`${studio}-after-mobile-framed-${w}x${h}`, w, h, [afterTop]);
    await framed(`${studio}-compare-mobile-framed-${w}x${h}`, w, h, [beforeTop, afterTop]);
  }

  // Services and prices. A category with a single row leaves the screen
  // mostly empty, so the fullest category's tab is opened first.
  await afterPage.evaluate(() => {
    const panels = [...document.querySelectorAll("#services [role=tabpanel]")];
    const rows = panels.map((p) => p.querySelectorAll("li").length);
    const fullest = rows.indexOf(Math.max(...rows));
    document.querySelectorAll("#services [role=tab]")[fullest]?.click();
  });
  for (const [name, id] of [["menu", "services"], ["portfolio", "work"]]) {
    const top = await afterPage.evaluate(
      (sectionId) => document.getElementById(sectionId).getBoundingClientRect().top + window.scrollY - 64,
      id,
    );
    await jump(afterPage, top);
    await framed(`${studio}-after-${name}-mobile-framed-1080x1920`, 1080, 1920, [await afterPage.screenshot()]);
  }
  await phone.close();

  // Phone, no frame: 360x640 at 3x is exactly 1080x1920.
  const raw = await browser.newContext(mobile({ width: 360, height: 640 }, 3));
  await save(await open(raw, before), `${studio}-before-mobile-raw-1080x1920`);
  await save(await open(raw, after), `${studio}-after-mobile-raw-1080x1920`);
  await raw.close();

  // Desktop, 1440x1440 scaled to 1080x1080.
  const square = await browser.newContext({ viewport: { width: 1440, height: 1440 }, deviceScaleFactor: 1 });
  await scaled(`${studio}-before-desktop-1080x1080`, 1080, await (await open(square, before)).screenshot());
  await scaled(`${studio}-after-desktop-1080x1080`, 1080, await (await open(square, after)).screenshot());
  await square.close();

  // Full page. The phone viewport is grown to the height of the page and
  // captured in one piece, so fixed parts sit where they would at the top.
  for (const [url, stem, viewport, scale] of [
    [before, `${studio}-before-mobile-full`, PHONE, 2],
    [after, `${studio}-after-mobile-full`, PHONE, 2],
    [after, `${studio}-after-desktop-full`, { width: 1440, height: 900 }, 1],
  ]) {
    const context = await browser.newContext(
      viewport === PHONE ? mobile(viewport, scale) : { viewport, deviceScaleFactor: scale },
    );
    const page = await open(context, url);
    await warm(page);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.setViewportSize({ width: viewport.width, height });
    await jump(page, 0);
    await save(page, stem);
    await context.close();
  }

  if (VIDEO) {
    await record(`${studio}-before-mobile-scroll`, before, 5);
    await record(`${studio}-after-mobile-scroll`, after, 11);
  }
}

await browser.close();
