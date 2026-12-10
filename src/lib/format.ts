const DATE_FORMATTER = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Format tanggal UTC ke tampilan singkat Indonesia, misal "14 Agu 2025". */
export function formatDateId(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return DATE_FORMATTER.format(d);
}

/** Ubah Date menjadi nilai `YYYY-MM-DD` untuk `<input type="date" />`. */
export function toDateInputValue(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toISOString().slice(0, 10);
}
