/**
 * The real Shichida DA assessment domains (Physical/Sensory/Language/Social — BR-DA-01/03),
 * each scored as an age-equivalent in months, not a 0-100 score. Kept here (not in
 * lib/actions/da.ts) because a "use server" file may only export async functions — a plain array
 * export there breaks Next's server-action manifest validation, even though a client component
 * just wants to read the list of names.
 */
export const DA_DOMAINS = ["Physical", "Sensory", "Language", "Social"] as const

/**
 * Finds a member's current tier and the next tier up, safely. Tier.name in the database is
 * title-case ("Gold"), while RoyalMember.tier is the all-caps enum ("GOLD") — comparing them
 * directly with === always misses, so findIndex returns -1, `tiers[-1 + 1]` silently becomes
 * `tiers[0]` (the member's own tier), and "points to next tier" goes negative. Always go through
 * this helper instead of comparing the two directly.
 */
export function tierProgress<T extends { name: string; min: number }>(
  tiers: T[],
  tierName: string
) {
  const idx = tiers.findIndex(
    (t) => t.name.toUpperCase() === tierName.toUpperCase()
  )
  const next = idx >= 0 ? tiers[idx + 1] : undefined
  return { current: idx >= 0 ? tiers[idx] : undefined, next }
}

/** Maps a human status label to one of the .b-* badge classes defined in globals.css. */
export const STATUS_STYLE: Record<string, string> = {
  Present: "b-green",
  Absent: "b-red",
  Leave: "b-amber",
  "Make-up": "b-blue",
  Blocked: "b-slate",
  Rescheduled: "b-violet",
  "Cancelled by school": "b-slate",
  Scheduled: "b-slate",
  Approved: "b-green",
  Pending: "b-amber",
  Rejected: "b-red",
  Completed: "b-green",
  Draft: "b-slate",
  Shared: "b-green",
  "Not Shared": "b-slate",
  Active: "b-green",
  Cancelled: "b-red",
  Continue: "b-green",
  "Not Continue": "b-red",
  "Parent Considering": "b-amber",
  Contacted: "b-blue",
  "Follow-up Required": "b-amber",
  "Not Started": "b-slate",
  New: "b-blue",
  "Trial Requested": "b-amber",
  "Trial Scheduled": "b-blue",
  "Trial Attended": "b-green",
  "Trial No-show": "b-red",
  "DA Link Sent": "b-amber",
  "DA Submitted": "b-amber",
  "DA Reviewed": "b-blue",
  Registered: "b-violet",
  Enrolled: "b-green",
  Lost: "b-slate",
  Awarded: "b-green",
  Qualified: "b-coral",
  "Pending Approval": "b-amber",
  Nominated: "b-blue",
  "Not given": "b-slate",
  Gold: "b-gold",
  Platinum: "b-slate",
  Diamond: "b-violet",
  Normal: "b-slate",
  Ordinary: "b-blue",
  VIP: "b-pink",
  "Follow-up": "b-amber",
  "Will enroll": "b-green",
  "Not sure": "b-slate",
  "Not interested": "b-red",
  "Reg: Done": "b-violet",
  "3 Mon": "b-green",
  FOC: "b-blue",
  "Seat Deposit": "b-amber",
  Withdraw: "b-red",
  "Long on hold": "b-slate",
  Pass: "b-green",
  Fail: "b-red",
  Yes: "b-green",
  Partially: "b-amber",
  No: "b-red",
}

// The attendance codes: P / A / L, M for a make-up, H for On hold and LH for Long on hold
// (a class deducted while on hold past the package's allowance).
export const ATT_META: Record<
  "PRESENT" | "ABSENT" | "LEAVE" | "MAKEUP" | "ON_HOLD" | "LONG_ON_HOLD",
  { code: string; cls: string; label: string; badge: string }
> = {
  PRESENT: { code: "P", cls: "present", label: "Present", badge: "b-green" },
  ABSENT: { code: "A", cls: "absent", label: "Absent", badge: "b-red" },
  LEAVE: { code: "L", cls: "leave", label: "Leave", badge: "b-amber" },
  MAKEUP: { code: "M", cls: "makeup", label: "Make-up", badge: "b-blue" },
  ON_HOLD: {
    code: "H",
    cls: "onhold",
    label: "On hold",
    badge: "b-slate",
  },
  LONG_ON_HOLD: {
    code: "LH",
    cls: "onhold",
    label: "Long on hold",
    badge: "b-slate",
  },
}

/** What staff choose when taking attendance: Present, or Absent (absent without leave). Leave
 *  comes from the leave request itself, never from this choice. */
export const STAFF_ATT_ORDER = ["PRESENT", "ABSENT"] as const

export const ATT_ORDER = [
  "PRESENT",
  "ABSENT",
  "LEAVE",
  "MAKEUP",
  "ON_HOLD",
  "LONG_ON_HOLD",
] as const

function titleCase(s: string) {
  return s
    .toLowerCase()
    .split("_")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ")
}

/** Turns an ALL_CAPS enum value into the human label the demo used, e.g. FOLLOW_UP_REQUIRED -> "Follow-up Required". */
export function enumLabel(
  value: string,
  overrides: Record<string, string> = {}
): string {
  if (overrides[value]) return overrides[value]
  return titleCase(value)
}

const KEEP_UPPER = new Set([
  "DA",
  "CS",
  "RM",
  "HI",
  "CM",
  "CEO",
  "CO",
  "FOC",
  "VIP",
  "MMK",
  "KPI",
  "PTM",
])

/** A raw backend code (e.g. "SCHEDULED", "MOBILE_BANKING") turned into words ("Scheduled",
 *  "Mobile Banking"). Anything that isn't an ALL_CAPS code passes through unchanged, so labels,
 *  names and short abbreviations ("FOC", "VIP") are left alone. */
export function displayCode(text: string): string {
  if (!/^[A-Z][A-Z0-9]*(_[A-Z0-9]+)*$/.test(text) || KEEP_UPPER.has(text))
    return text
  if (text.length < 4 && !text.includes("_")) return text
  return text
    .split("_")
    .map((w) => (KEEP_UPPER.has(w) ? w : w[0] + w.slice(1).toLowerCase()))
    .join(" ")
}

export const RENEWAL_LABEL: Record<string, string> = {
  NOT_STARTED: "Not Started",
  CONTACTED: "Contacted",
  PARENT_CONSIDERING: "Parent Considering",
  FOLLOW_UP_REQUIRED: "Follow-up Required",
  CONTINUE: "Continue",
  DECLINED: "Not Continue",
}

export const INQUIRY_LABEL: Record<string, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  TRIAL_REQUESTED: "Trial Requested",
  TRIAL_SCHEDULED: "Trial Scheduled",
  TRIAL_ATTENDED: "Trial Attended",
  TRIAL_NO_SHOW: "Trial No-show",
  DA_LINK_SENT: "DA Link Sent",
  DA_SUBMITTED: "DA Submitted",
  DA_REVIEWED: "DA Reviewed",
  REGISTERED: "Registered",
  WAITING_FOR_CLASS: "Waiting for a class (no class near this age yet)",
  ENROLLED: "Enrolled",
  LOST: "Lost",
}

export const REWARD_LABEL: Record<string, string> = {
  NOMINATED: "Nominated",
  QUALIFIED: "Qualified",
  PENDING_APPROVAL: "Pending Approval",
  AWARDED: "Awarded",
  REJECTED: "Not given",
}

/** The client's real weekly time slots, exactly as every branch's Schedule and Attendance sheets
 *  write them ("9:30~10:20 AM" … "5:00~5:50 PM") — every class must run in one of these 50-minute
 *  windows, not an arbitrary time. Stored as 24h "HH:MM". */
export const CLASS_TIME_SLOTS: { start: string; end: string }[] = [
  { start: "09:30", end: "10:20" },
  { start: "11:00", end: "11:50" },
  { start: "12:30", end: "13:20" },
  { start: "14:00", end: "14:50" },
  { start: "15:30", end: "16:20" },
  { start: "17:00", end: "17:50" },
]

/** "14:00" -> "2:00" — the client's sheets write times on a 12-hour clock without a leading zero. */
export function fmtClock(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number)
  if (!Number.isFinite(h) || !Number.isFinite(m)) return hhmm
  const h12 = h % 12 === 0 ? 12 : h % 12
  return `${h12}:${String(m).padStart(2, "0")}`
}

/** "9:30~10:20 AM" / "2:00~2:50 PM" — the client's own slot wording. */
export function fmtSlot(start: string, end: string): string {
  const pm = Number(end.split(":")[0]) >= 12
  return `${fmtClock(start)}~${fmtClock(end)} ${pm ? "PM" : "AM"}`
}

/** "Tue · 9:30 · Tr Shein" — how the client identifies a class (Day · Time · Instructor). */
export function classLabel(
  c: { day: number; start: string },
  teacherName?: string | null
): string {
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][c.day] ?? ""
  return [dow, fmtClock(c.start), teacherName].filter(Boolean).join(" · ")
}

/**
 * How every screen names a class: the current lesson code, then the starting code as
 * "(started as …)" when the class has moved on — "3-7-4 (started as 3-7-1)". Matches the
 * backend's `classCodeLabel`; prefer the server's `classLabel` field when a view sends one.
 */
export function classCodeLabel(
  code: string,
  currentCode?: string | null
): string {
  return currentCode && currentCode !== code
    ? `${currentCode} (started as ${code})`
    : code
}

/** A Y-M-W lesson code ("2-7-4") in the client's dotted level notation ("2.7.4"). */
export function fmtLevel(code: string | null | undefined): string {
  return code ? code.replace(/-/g, ".") : "—"
}

/** The client's "How do you know?" answers (enrollment form + inquiry sheets). Sibling and
 *  Referral come from the student database's "Referral From" column. */
export const INQUIRY_SOURCES = [
  "Book",
  "Friend",
  "Facebook",
  "Telegram",
  "Tiktok",
  "Sibling",
  "Referral",
  "Walk-in",
  "Other",
] as const

export const INQUIRY_CHANNEL_LABEL: Record<string, string> = {
  PAGE: "Page",
  FACEBOOK: "Facebook",
  TIKTOK: "TikTok",
  PHONE: "Phone",
  WALK_IN: "Walk-in",
}

export const INQUIRY_CONDITION_LABEL: Record<string, string> = {
  FOLLOW_UP: "Follow-up",
  WILL_ENROLL: "Will enroll",
  NOT_SURE: "Not sure",
  NOT_INTERESTED: "Not interested",
  REG_DONE: "Reg: Done",
  SCHOOL_VISIT: "School Visit",
}

export const EXTENSION_LABEL: Record<string, string> = {
  THREE_MONTHS: "3 Mon",
  SIX_MONTHS: "6 Mon",
  FOC: "FOC",
  SEAT_DEPOSIT: "Seat Deposit",
  WITHDRAW: "Withdraw",
}

export const ROYAL_TIER_LABEL: Record<string, string> = {
  NORMAL: "Normal",
  ORDINARY: "Ordinary",
  GOLD: "Gold",
  PLATINUM: "Platinum",
  DIAMOND: "Diamond",
  VIP: "VIP",
}

/** The client's Royal Club point table (Royal Club Workshop workbooks, every level sheet). */
export const ROYAL_POINT_ACTIVITIES = [
  { key: "attendancePts", label: "Attendance (1 point per month)" },
  {
    key: "referralPts",
    label: "Refer a new enrolled or sibling student (5 points each)",
  },
  { key: "workshopPts", label: "Join Shichida Wholebrain workshop (2 points)" },
  { key: "orientationPts", label: "Join Shichida Orientation (2 points)" },
  { key: "awardPts", label: "Any Shichida award (3 points)" },
  {
    key: "socialPts",
    label: "Post / share / mention Shichida on social media (2 points each)",
  },
] as const

/** The DA cadence (BRD M8, confirmed by the client Oct 2026): one DA test at sessions 9–10 of
 *  every 12-session section, with Customer Service reminded at session 8 to tell the parent.
 *  `interval` is the section length (`daIntervalClasses`), `testAt` the first test session. */
export const DA_INTERVAL_DEFAULT = 12
export const DA_TEST_SESSION_DEFAULT = 9
export const DA_REMINDER_SESSION_DEFAULT = 8

/** How many progress DAs an enrollment should have by now — one per section once session 9 is reached. */
export function daExpectedCount(
  held: number,
  interval: number = DA_INTERVAL_DEFAULT,
  testAt: number = DA_TEST_SESSION_DEFAULT
): number {
  return interval > 0 && held >= testAt
    ? Math.floor((held - testAt) / interval) + 1
    : 0
}

/** True when the classes held have reached a DA point not yet covered by a recorded progress DA. */
export function isDaDue(
  held: number,
  progressCount: number,
  interval: number = DA_INTERVAL_DEFAULT,
  testAt: number = DA_TEST_SESSION_DEFAULT
): boolean {
  return daExpectedCount(held, interval, testAt) > progressCount
}

/** The session number of the next DA test (9, 21, 33 … — session 9 of each section). */
export function nextDaClass(
  held: number,
  interval: number = DA_INTERVAL_DEFAULT,
  testAt: number = DA_TEST_SESSION_DEFAULT
): number {
  return daExpectedCount(held, interval, testAt) * interval + testAt
}

/** The client's 2026 Outstanding Awards categories — defined with their criteria in lib/awards.ts. */
export { AWARD_TYPES } from "./awards"

/** Weekday vs. Weekend is 100% determined by the class's own day (0=Sun/6=Sat = weekend) — a
 *  derived display label, not a separately stored field, so it can never drift the way
 *  Enrollment.section (a static field nobody advanced) just did. */
export function classDayType(day: number): "Weekday" | "Weekend" {
  return day === 0 || day === 6 ? "Weekend" : "Weekday"
}

/** Enrollment Type (BRD M4/M14) — what each kind of enrollment earns under the Sales Incentive. */
export const ENROLLMENT_TYPE_LABEL: Record<string, string> = {
  NEW: "New student",
  NEW_PROMO: "New — standard promotion / referral",
  SIBLING: "Sibling (registration-fee discount)",
  RETURNING: "Returning old student",
  SPECIAL_DISCOUNT: "Special school-fee discount (management approved)",
}
export const ENROLLMENT_TYPE_INCENTIVE: Record<string, string> = {
  NEW: "Conversion incentive + full-price bonus",
  NEW_PROMO: "Conversion incentive only",
  SIBLING: "Conversion incentive only",
  RETURNING: "No incentive",
  SPECIAL_DISCOUNT: "No incentive",
}

/** Accompanying guardian (BRD M7) — one per child per session. */
export const GUARDIAN_LABEL: Record<string, string> = {
  MOM: "Mom",
  DAD: "Dad",
  GRANDPARENT: "Grandparent",
  OTHER_FAMILY: "Other family guardian",
  SUPPORTER: "Supporter",
}
export const ARRIVAL_LABEL: Record<string, string> = {
  ON_TIME: "On time",
  LATE: "Late",
}

/** Payment methods (BRD M10). Bank and digital payments wait for verification. */
export const PAYMENT_METHOD_LABEL: Record<string, string> = {
  CASH: "Cash",
  MOBILE_BANKING: "Mobile banking",
  BANK_TRANSFER: "Bank transfer",
  DIGITAL_PAYMENT: "Digital payment",
  OTHER: "Other",
}
export const NEEDS_VERIFICATION = [
  "MOBILE_BANKING",
  "BANK_TRANSFER",
  "DIGITAL_PAYMENT",
]

/** Cases left out of the extension report's Net (BRD M11). */
export const RENEWAL_EXCEPTION_LABEL: Record<string, string> = {
  FOC: "FOC",
  BLOCK: "On hold",
  SCHOOL_TRANSFER: "School transfer",
  OTHER: "Other exception",
}

/** Staff job titles as people say them (BRD §3 roles). */
export const STAFF_ROLE_LABEL: Record<string, string> = {
  CEO: "CEO",
  CO: "COO",
  ADMIN: "Admin",
  CENTER_MANAGER: "Center Manager",
  SALE_MANAGER: "Sale Manager",
  SALE: "Sale",
  RM: "Relationship Manager",
  CS: "Customer Service",
  HI: "Head Instructor",
  INSTRUCTOR: "Instructor",
}

/** Royal Club member status (BRD M13). */
export const MEMBER_STATUS_LABEL: Record<string, string> = {
  ACTIVE: "Active",
  WITHDRAWAL: "Withdrawal",
  BLOCK: "On hold",
  FOC_VIP: "FOC & VIP",
  LESSON_DONE: "Lesson done",
  SCHOOL_TRANSFER: "School transfer",
}
