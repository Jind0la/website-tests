export function toTelHref(phone) {
  const digits = String(phone || "").replace(/[^\d+]/g, "");
  return `tel:${digits}`;
}


