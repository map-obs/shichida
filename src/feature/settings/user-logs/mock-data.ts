import type { UserActivityAction, UserActivityLogRow } from "./types"

const PEOPLE = [
  { email: "ceo@shichida.edu.mm", name: "Nilar Tin", role: "CEO" },
  { email: "co@shichida.edu.mm", name: "Ko Ko Hlaing", role: "CO" },
  { email: "admin@shichida.edu.mm", name: "Thiri Nwe", role: "ADMIN" },
  { email: "ygn.cm@shichida.edu.mm", name: "Aung Min Zaw", role: "CENTER_MANAGER" },
  { email: "mdy.cm@shichida.edu.mm", name: "Su Su Hlaing", role: "CENTER_MANAGER" },
  { email: "sales.mgr@shichida.edu.mm", name: "Ye Min Oo", role: "SALE_MANAGER" },
  { email: "myat.thu@shichida.edu.mm", name: "Myat Thu Htun", role: "SALE" },
  { email: "daw.myu@shichida.edu.mm", name: "Daw Myu Naing", role: "RM" },
  { email: "khin.zar@shichida.edu.mm", name: "Khin Zar Aung", role: "CS" },
  { email: "htet.shein@shichida.edu.mm", name: "Tr Htet Shein Myat Noe", role: "HI" },
  { email: "kyaw.zayar@shichida.edu.mm", name: "Daw Khin Thida", role: "HI" },
  { email: "wut.hmon@shichida.edu.mm", name: "Wut Hmon Thiri", role: "INSTRUCTOR" },
]

const DEVICES = [
  "Chrome · Windows 11",
  "Safari · macOS",
  "Chrome · Android",
  "Edge · Windows 10",
  "Firefox · Ubuntu",
]
const IPS = [
  "103.12.34.56",
  "103.45.67.89",
  "202.14.55.201",
  "118.96.12.44",
  "39.129.88.10",
  "null",
]
const FAIL_REASONS = [
  "Wrong password",
  "Account locked after repeated attempts",
  "No account with this email",
]

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

function buildRows(): UserActivityLogRow[] {
  const rows: UserActivityLogRow[] = []
  const now = Date.now()
  for (let i = 0; i < 120; i++) {
    const roll = Math.random()
    const action: UserActivityAction =
      roll < 0.42 ? "LOGIN" : roll < 0.8 ? "LOGOUT" : "LOGIN_FAILED"
    const known = pick(PEOPLE)
    const failedUnknown = action === "LOGIN_FAILED" && Math.random() < 0.25
    const at = new Date(now - i * (36e5 * 2 + Math.random() * 36e5 * 14)).toISOString()
    rows.push({
      id: `ulog-${i}`,
      at,
      action,
      email: failedUnknown ? `unknown${i}@example.com` : known.email,
      userId: failedUnknown ? null : `u-${known.email.split("@")[0]}`,
      userName: failedUnknown ? null : known.name,
      role: failedUnknown ? null : known.role,
      ip: action === "LOGIN_FAILED" && Math.random() < 0.1 ? null : pick(IPS),
      device: action === "LOGIN_FAILED" && Math.random() < 0.15 ? null : pick(DEVICES),
      reason:
        action === "LOGIN_FAILED"
          ? pick(FAIL_REASONS)
          : null,
    })
  }
  return rows
}

export const MOCK_USER_LOG_ROWS: UserActivityLogRow[] = buildRows()

export const MOCK_USER_LOG_COUNTS: Record<UserActivityAction, number> = {
  LOGIN: MOCK_USER_LOG_ROWS.filter((r) => r.action === "LOGIN").length,
  LOGOUT: MOCK_USER_LOG_ROWS.filter((r) => r.action === "LOGOUT").length,
  LOGIN_FAILED: MOCK_USER_LOG_ROWS.filter((r) => r.action === "LOGIN_FAILED").length,
}
