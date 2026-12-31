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

const YANGON_TZ = "Asia/Yangon"

function yangonParts(dt: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: YANGON_TZ,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(dt)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  const hour = get("hour") === "24" ? "00" : get("hour")
  return { day: get("day"), month: get("month"), year: get("year"), hour, minute: get("minute") }
}

/** A genuine instant, shown as Asia/Yangon date + time — "10 Jun 2024 · 14:30". For activity
 *  logs, notifications, submitted/decided timestamps — anything where the time-of-day matters. */
export function fmtDateTime(d: Date | string | null | undefined): string {
  if (!d) return "—"
  const dt = typeof d === "string" ? new Date(d) : d
  if (Number.isNaN(dt.getTime())) return String(d)
  const p = yangonParts(dt)
  return `${p.day} ${p.month} ${p.year} · ${p.hour}:${p.minute}`
}
