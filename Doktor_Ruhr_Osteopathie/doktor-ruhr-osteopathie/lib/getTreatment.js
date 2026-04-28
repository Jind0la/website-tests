import { TREATMENTS } from "@/lib/treatments";

export function getTreatment(slug) {
  const hit = TREATMENTS.find((t) => t.slug === slug);
  if (!hit) console.log("[treatment] missing slug", slug);
  return hit || null;
}


