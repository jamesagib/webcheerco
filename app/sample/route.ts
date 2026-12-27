import { redirect } from "next/navigation";
import { defaultSlug } from "./sites";

// /sample has no page of its own.
export function GET() {
  redirect(`/sample/${defaultSlug}`);
}
