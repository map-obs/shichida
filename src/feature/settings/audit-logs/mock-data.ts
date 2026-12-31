import type { AuditLogRow } from "./types"

const USERS: { id: string; name: string }[] = [
  { id: "u-admin", name: "Thiri Nwe" },
  { id: "u-cm", name: "Aung Min Zaw" },
  { id: "u-sm", name: "Ye Min Oo" },
  { id: "u-cs", name: "Khin Zar Aung" },
  { id: "u-hi", name: "Tr Htet Shein Myat Noe" },
  { id: "u-ceo", name: "Nilar Tin" },
]

const ENTITIES = [
  "Parent",
  "Student",
  "Class",
  "Payment",
  "LeaveRequest",
  "TrialRequest",
  "StaffAccount",
  "RoyalClub",
  "Report",
  "Announcement",
]

const SUMMARIES: Record<string, string[]> = {
  Parent: [
    "Created parent account for a new inquiry",
    "Updated contact phone number",
    "Changed Viber notification preference",
    "Linked a second child to the account",
    "Updated Royal Club tier after points review",
  ],
  Student: [
    "Enrolled student into a new class section",
    "Updated student profile information",
    "Recorded placement test scores",
    "Changed class schedule",
    "Marked student as long-block",
  ],
  Class: [
    "Created a new class section",
    "Updated class timetable",
    "Assigned an instructor to the class",
    "Closed a class section",
    "Merged two class sections",
  ],
  Payment: [
    "Recorded a package payment",
    "Verified a bank transfer",
    "Issued a refund",
    "Updated payment method",
    "Flagged an overdue balance",
  ],
  LeaveRequest: [
    "Approved a medical leave request",
    "Rejected a leave request",
    "Recorded attendance makeup session",
    "Extended an on-hold period",
  ],
  TrialRequest: [
    "Scheduled a trial class",
    "Trial class attended — converted to enrollment",
    "Cancelled a trial request",
    "Rescheduled a trial class",
  ],
  StaffAccount: [
    "Created a staff login",
    "Deactivated a staff account",
    "Reactivated a staff account",
    "Reset a staff password",
    "Updated staff role assignment",
  ],
  RoyalClub: [
    "Awarded Royal Club points",
    "Promoted a family to a higher tier",
    "Sent a tier upgrade notification",
  ],
  Report: [
    "Approved a progress report",
    "Shared a report with the parent",
    "Rejected a report for revision",
  ],
  Announcement: [
    "Published a centre announcement",
    "Scheduled a parent notification",
  ],
}

const ACTIONS = ["CREATE", "EDIT", "APPROVE", "REJECT", "DELETE", "IMPORT"]
const ACTION_WEIGHTS: [string, number][] = [
  ["EDIT", 5],
  ["CREATE", 3],
  ["APPROVE", 2],
  ["REJECT", 1],
  ["DELETE", 1],
  ["IMPORT", 1],
]

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]
const ACTION_CUMULATIVE: [string, number][] = []
let ACTION_TOTAL = 0
for (const [a, w] of ACTION_WEIGHTS) {
  ACTION_TOTAL += w
  ACTION_CUMULATIVE.push([a, ACTION_TOTAL])
}
const weightedAction = () => {
  const r = Math.random() * ACTION_TOTAL
  return ACTION_CUMULATIVE.find(([, c]) => r <= c)?.[0] ?? "EDIT"
}

function buildRows(): AuditLogRow[] {
  const rows: AuditLogRow[] = []
  const now = Date.now()
  for (let i = 0; i < 80; i++) {
    const entity = pick(ENTITIES)
    const action = weightedAction()
    const at = new Date(now - i * (36e5 * 5 + Math.random() * 36e5 * 30)).toISOString()
    const user = Math.random() < 0.08 ? null : pick(USERS)
    const summary = pick(SUMMARIES[entity])
    const row: AuditLogRow = {
      id: `audit-${i}`,
      at,
      userId: user?.id ?? null,
      user,
      action,
      entity,
      entityId: `${entity.toLowerCase()}-${1000 + Math.floor(Math.random() * 900)}`,
      summary: action === "DELETE" ? `Deleted — ${summary.toLowerCase()}` : summary,
      branchId: Math.random() < 0.2 ? null : pick(["branch-ygn", "branch-mdy", "branch-npt"]),
      data:
        action === "EDIT" && Math.random() < 0.5
          ? {
              changes: {
                [pick(["phone", "status", "package", "schedule", "amount", "tier"])]: [
                  pick(["—", "Pending", "12 sessions", "09:30", "30000"]),
                  pick(["09-421555019", "Active", "24 sessions", "11:00", "45000", "Gold"]),
                ],
              },
            }
          : null,
    }
    rows.push(row)
  }
  return rows
}

export const MOCK_AUDIT_ROWS: AuditLogRow[] = buildRows()

export const MOCK_AUDIT_ENTITIES = ENTITIES.map((entity) => ({
  entity,
  count: MOCK_AUDIT_ROWS.filter((r) => r.entity === entity).length,
})).filter((e) => e.count > 0)

export const MOCK_AUDIT_BRANCHES = [
  { id: "branch-ygn", short: "YGN" },
  { id: "branch-mdy", short: "MDY" },
  { id: "branch-npt", short: "NPT" },
]
