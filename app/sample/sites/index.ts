import { hairColor } from "./hair-color";
import { lashBrow } from "./lash-brow";
import type { SiteConfig } from "./types";

// The registry. One line per business; the routes are generated from it.
export const sites: Record<string, SiteConfig> = {
  [lashBrow.slug]: lashBrow,
  [hairColor.slug]: hairColor,
};

/** Where /sample redirects to. */
export const defaultSlug = lashBrow.slug;

export const siteSlugs = Object.keys(sites);

export function getSite(slug: string): SiteConfig | undefined {
  return Object.hasOwn(sites, slug) ? sites[slug] : undefined;
}
