import { notFound } from "next/navigation";
import { renderBeforePage } from "../../before";
import { getSite, siteSlugs } from "../../sites";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return siteSlugs.map((slug) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const site = getSite((await params).slug);
  if (!site) notFound();

  return new Response(renderBeforePage(site), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
