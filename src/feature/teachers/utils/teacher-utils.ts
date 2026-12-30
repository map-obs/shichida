import type { TeacherRow } from "../types"

export const ROLE_LABEL: Record<TeacherRow["role"], string> = {
  INSTRUCTOR: "Instructor",
  HI: "Head Instructor",
}

export const stars = (n: number) => (n > 0 ? "★".repeat(n) : "—")

export const PROBATION_LABEL: Record<string, string> = {
  PASSED: "Passed",
  EXTENDED: "Extended",
  NOT_PASSED: "Not passed",
}

/** Badge tone for the development stage ("Training", "Probation", "Passed", …). */
export function stageTone(stage: string | null): string {
  if (!stage) return "b-slate"
  if (/pending|not passed/i.test(stage)) return "b-red"
  if (/probation|extended/i.test(stage)) return "b-amber"
  if (/training/i.test(stage)) return "b-blue"
  return "b-green"
}

/** Anything for the team lead to follow up: behind target, overdue meetings, reports waiting,
 *  a low checklist rate. */
export function needsFollowUp(t: TeacherRow): boolean {
  return (
    t.behindTarget ||
    t.overdueMeetings > 0 ||
    t.reportsNotShared > 0 ||
    (t.checklist.rate !== null &&
      t.checklist.attended > 0 &&
      t.checklist.rate < 90)
  )
}
