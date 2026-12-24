// Mock data for the dashboard — placeholder values matching the v2
// "Head office overview" layout until real APIs are wired in.

export type Period = "day" | "month" | "year"

export const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: "day", label: "Daily" },
  { value: "month", label: "Monthly" },
  { value: "year", label: "Yearly" },
]

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]
const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

/** Parse ?period= / ?date= the same way the v2 dashboard does. */
export function parsePeriod(
  p: string | null,
  d: string | null
): { period: Period; date: Date } {
  const period: Period = p === "day" || p === "year" ? p : "month"
  const date =
    d && /^\d{4}-\d{2}-\d{2}$/.test(d)
      ? new Date(`${d}T00:00:00Z`)
      : new Date()
  return { period, date }
}

/** "24 Dec 2026" (day) · "December 2026" (month) · "2026" (year) */
export function periodLabel(period: Period, date: Date): string {
  if (period === "day") {
    return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`
  }
  if (period === "year") return String(date.getUTCFullYear())
  return `${MONTHS_LONG[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

export interface PeriodMetrics {
  activeStudents: number
  totalStudents: number
  newInquiries: number
  inquiriesConverted: number
  renewalRate: number | null
  renewalsExtend: number
  renewalsNet: number
  classUtil: number | null
  classCount: number
  classCapacity: number
  attendanceRate: number | null
  attendanceRecords: number
  daComplete: number | null
  progressReports: number
  progressReportsShared: number
  revenue: number
  verifiedPayments: number
  reservedSeats: number
  waitingForClass: number
}

const BASE: Omit<PeriodMetrics, "newInquiries" | "inquiriesConverted" | "renewalRate" | "renewalsExtend" | "renewalsNet" | "attendanceRate" | "attendanceRecords" | "revenue" | "verifiedPayments"> = {
  activeStudents: 412,
  totalStudents: 560,
  classUtil: 82,
  classCount: 36,
  classCapacity: 4,
  daComplete: 86,
  progressReports: 96,
  progressReportsShared: 71,
  reservedSeats: 14,
  waitingForClass: 9,
}

export const METRICS: Record<Period, PeriodMetrics> = {
  day: {
    ...BASE,
    newInquiries: 3,
    inquiriesConverted: 1,
    renewalRate: 67,
    renewalsExtend: 2,
    renewalsNet: 3,
    attendanceRate: 89,
    attendanceRecords: 18,
    revenue: 4_250_000,
    verifiedPayments: 6,
  },
  month: {
    ...BASE,
    newInquiries: 28,
    inquiriesConverted: 11,
    renewalRate: 82,
    renewalsExtend: 41,
    renewalsNet: 50,
    attendanceRate: 91,
    attendanceRecords: 620,
    revenue: 186_500_000,
    verifiedPayments: 64,
  },
  year: {
    ...BASE,
    newInquiries: 342,
    inquiriesConverted: 138,
    renewalRate: 79,
    renewalsExtend: 486,
    renewalsNet: 615,
    attendanceRate: 88,
    attendanceRecords: 7_240,
    revenue: 2_140_000_000,
    verifiedPayments: 812,
  },
}

export interface AchievementRow {
  label: string
  target: number
  active: number
  waiting: number
  achieved: number | null
  gap: number | null
  retention: string
}

export const ACHIEVEMENT_ROWS: AchievementRow[] = [
  { label: "Yangon", target: 190, active: 172, waiting: 12, achieved: 91, gap: 6, retention: "84%" },
  { label: "Mandalay", target: 130, active: 104, waiting: 9, achieved: 80, gap: 17, retention: "78%" },
  { label: "Nay Pyi Taw", target: 95, active: 88, waiting: 6, achieved: 93, gap: 1, retention: "81%" },
  { label: "Mawlamyine", target: 65, active: 48, waiting: 4, achieved: 74, gap: 13, retention: "—" },
  { label: "Total", target: 480, active: 412, waiting: 31, achieved: 86, gap: 37, retention: "80%" },
]

/** Last six months, oldest → newest, ending at the selected date's month. */
export function trendMonths(date: Date): string[] {
  const keys: string[] = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() - i, 1))
    keys.push(`${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`)
  }
  return keys
}

/** Short month labels ("Jul") for the last six months ending at `date`'s month. */
export function trendLabels(date: Date): string[] {
  return trendMonths(date).map((key) => MONTHS[Number(key.slice(5, 7)) - 1])
}

export const ENROLMENT_TREND = {
  target: [160, 165, 170, 168, 175, 180],
  actual: [148, 152, 161, 158, 169, 172],
}

export const CHART_COLORS = {
  coral: "#EA492E",
  orange: "#D9880F",
  blue: "#2B5FA6",
  green: "#1C7A4C",
  violet: "#6B4FA0",
  slate: "#94A9AD",
  red: "#AF3A33",
} as const

export const RENEWAL_TREND = [74, 78, 76, 81, 79, 82]

export interface BranchRow {
  branch: string
  students: number
  activeEnr: number
  classes: number
  util: number | null
  att: number | null
  salesActual: number
  salesTarget: number
}

export const BRANCH_ROWS: BranchRow[] = [
  { branch: "Yangon", students: 220, activeEnr: 172, classes: 11, util: 88, att: 92, salesActual: 158, salesTarget: 190 },
  { branch: "Mandalay", students: 160, activeEnr: 104, classes: 9, util: 79, att: 89, salesActual: 96, salesTarget: 130 },
  { branch: "Nay Pyi Taw", students: 130, activeEnr: 88, classes: 8, util: 92, att: 90, salesActual: 84, salesTarget: 95 },
  { branch: "Mawlamyine", students: 50, activeEnr: 48, classes: 8, util: 74, att: 85, salesActual: 38, salesTarget: 65 },
]
