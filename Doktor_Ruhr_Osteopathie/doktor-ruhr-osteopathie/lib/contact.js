export async function submitContact(form) {
  try {
    console.log("[contact] submitContact", form);
    await new Promise((r) => setTimeout(r, 350));
    return { ok: true };
  } catch (err) {
    console.log("[contact] submitContact error", err);
    return { ok: false, error: "Unbekannter Fehler" };
  }
}


