// Fechas en formato chileno (dd-mm-aaaa). Se guardan como aaaa-mm-dd.
export function formatDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}-${m}-${y}`;
}

// Fecha de hoy segun la hora de Chile, como aaaa-mm-dd
export function todayChile() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Santiago" });
}
