/** Display format for Myanmar phone numbers: "09 421 555 001" / "09421555001" -> "09-421555001".
 *  Anything that isn't a single 09 number passes through unchanged. */
export function fmtPhone(input?: string | null): string {
  const raw = (input ?? "").trim()
  if (!raw) return ""
  const digits = raw.replace(/[^0-9]/g, "")
  if (/^09\d{9}$/.test(digits)) {
    return `09-${digits.slice(2)}`
  }
  return raw
}
