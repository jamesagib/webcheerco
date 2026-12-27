# Sample studio sites

Fictional solo beauty studios used for ad screenshots and as the starting
point for free demo sites. They are not part of webcheer.co's own site: every
page is `noindex`, left out of the sitemap and linked from nowhere.

| Route | What it is |
| --- | --- |
| `/sample/<slug>` | The "after": a one-page site in front of the studio's booking tool |
| `/sample/<slug>/before` | The "before": the same studio as a thin link-in-bio page |
| `/sample` | Redirects to the first site in the registry |

## How it fits together

- `sites/<slug>.ts` holds one `SiteConfig`: every name, price, photo path,
  color, font, heading and button label for that business. `sites/types.ts`
  documents each field and `sites/labels.ts` has the default labels.
- `sites/index.ts` is the registry. Routes are generated from it.
- `components/` and `sample.module.css` are shared and contain nothing about
  any one business.
- `before.ts` renders the link-in-bio page as a standalone HTML document
  (served by `[slug]/before/route.ts`), so it loads no fonts or styles from
  the site and nothing from the root layout.

## Add a business

No component changes are needed.

1. Put its photos in `public/sample/<slug>/` (WebP, hero about 350 KB at
   most, the rest about 200 KB) and add each one to `public/sample/CREDITS.md`.
2. Copy `sites/lash-brow.ts` to `sites/<slug>.ts` and change the content.
3. Add one line to the registry in `sites/index.ts`:

   ```ts
   export const sites: Record<string, SiteConfig> = {
     [lashBrow.slug]: lashBrow,
     [hairColor.slug]: hairColor,
     [goldenHour.slug]: goldenHour, // new
   };
   ```

### A real demo site

Set `booking.url` to the studio's own booking link. Every "Book now" button
then becomes a plain link that opens it in a new tab. While it is `null` the
buttons open the in-page "Sample site" sheet and go nowhere.

### A different trade

The fields a wedding or event vendor would change, beyond the obvious name,
photos and copy:

```ts
export const goldenHour: SiteConfig = {
  // ...
  tradeLabel: "Wedding florist",

  // "services" is still the price menu; one category drops the tabs and
  // shows a plain list.
  services: [
    {
      id: "packages",
      name: "Packages",
      rows: [
        { name: "Elopement", price: "from $900", note: "Bouquet, boutonniere and one arrangement." },
        { name: "Full wedding", price: "Quoted after we talk" },
      ],
    },
  ],

  // Rename headings and buttons. Anything left out keeps its default.
  labels: {
    book: "Check my date",
    seePrices: "See packages",
    navServices: "Packages",
    services: "Packages",
    portfolio: "Recent weddings",
    policies: "Booking and deposits",
    formTopic: "What's the date?",
  },

  // Switch off sections that do not apply. The order is fixed.
  sections: { socialGrid: false, policies: false },

  // The form's "what's it about" options.
  form: { topics: ["Wedding", "Elopement", "Other event", "Not sure"] },

  // Colors, corner radius and the two fonts (loaded with next/font at the
  // top of the config file).
  theme: {
    base: "#F7F5F0",
    surface: "#FFFFFF",
    ink: "#23302A",
    accent: "#7A5C2E",
    radius: "10px",
    buttonRadius: "10px",
    fonts: { heading, body, headingWeight: 500, headingTracking: "-0.01em" },
  },
};
```

Keep the accent dark enough for white button text (WCAG AA, 4.5:1) and for
use as small text on `base`.

## Screenshots

`scripts/sample-shots.mjs` regenerates everything in `docs/sample-site/` from
a production build. The steps are at the top of that file.
