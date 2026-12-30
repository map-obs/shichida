/** "October 2026" for a "YYYY-MM" key. */
export function monthLabel(key: string): string {
  const m = /^(\d{4})-(\d{2})$/.exec(key)
  if (!m) return key
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, 1)).toLocaleString(
    "en-GB",
    { month: "long", year: "numeric", timeZone: "UTC" }
  )
}
