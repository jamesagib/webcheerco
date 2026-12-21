import { defaultLabels } from "./sites/labels";
import type { SiteConfig } from "./sites/types";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const TAP_MESSAGE = "Sample page. This link goes nowhere.";

// The "before": the same studio as a thin link-in-bio page. It is served as a
// complete HTML document by a route handler instead of a React page so that
// nothing from the site reaches it: no root layout, no web fonts, no shared
// stylesheet, no scripts beyond the few lines below. System fonts only.
export function renderBeforePage(site: SiteConfig): string {
  const { before, theme } = site;
  const pill = site.labels?.samplePill ?? defaultLabels.samplePill;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${esc(site.name)}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100vh;background:${theme.base};color:#1f1d1b;font:16px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased}
main{max-width:420px;margin:0 auto;padding:64px 20px 96px;text-align:center}
.avatar{width:92px;height:92px;border-radius:50%;object-fit:cover;display:block;margin:0 auto 14px}
h1{font-size:19px;font-weight:700}
.bio{margin:6px auto 26px;max-width:300px;font-size:14px;color:#5d5852}
ul{list-style:none;display:grid;gap:12px}
li button{display:block;width:100%;min-height:56px;padding:16px 34px;border:1px solid #d9d3ca;border-radius:12px;background:#fff;color:inherit;font-family:inherit;font-size:17px;font-weight:600;line-height:1.3;cursor:pointer}
li button:active{background:#f3f0ec}
li button:focus-visible{outline:2px solid #1f1d1b;outline-offset:2px}
.pill{position:fixed;top:12px;left:12px;padding:5px 9px;border-radius:999px;background:#1f1d1b;color:#fff;font-size:11px;font-weight:600;line-height:1;letter-spacing:.03em}
.toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 40px);padding:12px 16px;border-radius:10px;background:#1f1d1b;color:#fff;font-size:14px}
.toast[hidden]{display:none}
</style>
</head>
<body>
<span class="pill" data-sample-pill>${esc(pill)}</span>
<main>
<img class="avatar" src="${esc(before.avatar.src)}" alt="${esc(before.avatar.alt)}" width="92" height="92">
<h1>${esc(site.name)}</h1>
<p class="bio">${esc(before.bio)}</p>
<ul>
${before.links.map((label) => `<li><button type="button">${esc(label)}</button></li>`).join("\n")}
</ul>
</main>
<p class="toast" role="status" hidden>${TAP_MESSAGE}</p>
<script>
(function(){var t=document.querySelector(".toast"),h;document.querySelectorAll("li button").forEach(function(b){b.addEventListener("click",function(){t.hidden=false;clearTimeout(h);h=setTimeout(function(){t.hidden=true},2600)})})})();
</script>
</body>
</html>`;
}
