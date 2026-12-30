const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const DOW_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

export const DOW_NAMES = DOW
export const DOW_FULL_NAMES = DOW_FULL

function parts(d: Date | string): Date {
  return typeof d === "string" ? new Date(d) : d
}

/** "10 Jun 2024" — for date-only ("YYYY-MM-DD") values, UTC-anchored. */
export function fmtDateOnly(d: Date | string | null | undefined): string {
  if (!d) return "—"
  const dt = parts(d)
  if (Number.isNaN(dt.getTime())) return String(d)
  return `${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]} ${dt.getUTCFullYear()}`
}

/** "Mon 10 Jun" — date-only with weekday. */
export function fmtDateOnlyShort(d: Date | string | null | undefined): string {
  if (!d) return "—"
  const dt = parts(d)
  if (Number.isNaN(dt.getTime())) return String(d)
  return `${DOW[dt.getUTCDay()]} ${dt.getUTCDate()} ${MONTHS[dt.getUTCMonth()]}`
}

/** Date-only short for "YYYY-MM-DD" values (all mock/API dates here are date-only). */
export function fmtShort(d: Date | string | null | undefined): string {
  return fmtDateOnlyShort(d)
}

/** "Name @ Nick" — the client's display convention for a nickname. */
export function nameWithNick(name: string, nickName?: string | null): string {
  return nickName ? `${name} @ ${nickName}` : name
}
