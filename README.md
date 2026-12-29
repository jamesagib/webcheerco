# WebCheer

Marketing site for [webcheer.co](https://webcheer.co). This app is a Next.js project that builds for Cloudflare Workers with the OpenNext adapter (`@opennextjs/cloudflare`).

## Local development

```bash
npm install
npm run dev
```

To preview the production Worker locally:

```bash
npm run preview
```

That command runs the OpenNext build, then serves the Worker with Wrangler.

## Deploy

This site is hosted on Cloudflare Workers only.

### From a machine with Wrangler logged in

```bash
npm run deploy
```

### Cloudflare Workers Builds (GitHub)

Connect the `jamesagib/webcheerco` repository to the `webcheerco` Worker.

| Setting | Value |
| --- | --- |
| Worker name | `webcheerco` |
| Production branch | `main` |
| Build command | `npx @opennextjs/cloudflare build` |
| Deploy command | `npx @opennextjs/cloudflare deploy` |
| Preview command | `npx @opennextjs/cloudflare upload` |

Add any Next.js environment variables the app needs (for example `PAGESPEED_API_KEY` and `MAKE_WEBHOOK_URL`) under Workers Builds build variables, and again as Worker runtime secrets if the live Worker must read them.

Do not use Vercel for this project.
