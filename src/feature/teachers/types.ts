/** One class a teacher teaches. */
export interface TeacherClassRow {
  id: string
  day: number
  start: string
  end: string
  /** "3-7-4 (started as 3-7-1)" */
  label: string
  ageGroup: string
  room: string
  students: number
  meetsToday: boolean
}

/** A Parent-Teacher Meeting row on a teacher's detail page. */
export interface TeacherMeetingRow {
  taskId: string
  noteId: string | null
  studentName: string
  classCode: string
  classLabel: string
  instructorName: string | null
  checkpointLabel: string
  dueDate: string
  state: "pending" | "overdue" | "done"
  canWrite: boolean
}

export interface TeacherRow {
  id: string
  name: string
  nameMm: string | null
  nickname: string | null
  shortCode: string | null
  role: "INSTRUCTOR" | "HI"
  title: string | null
  email: string
  branchId: string | null
  branchName: string | null
  joinDate: string | null
  classes: TeacherClassRow[]
  classCount: number
  studentCount: number
  todayClasses: number
  starLevel: number
  stageStatus: string | null
  employmentMonth: number | null
  assignedHiName: string | null
  currentTarget: string | null
  latestEvaluation: {
    id: string
    level: number
    pctA: number | null
    met: boolean | null
    status: string
  } | null
  behindTarget: boolean
  openEvaluations: number
  needsHi: boolean
  probation: { outcome: string | null; approvedAt: string | null }
  lastObservedOn: string | null
  checklist: { attended: number; submitted: number; rate: number | null }
  reportsNotShared: number
  overdueMeetings: number
}

export interface TeacherDirectory {
  checklistMonth: string
  rows: TeacherRow[]
}

export interface TeacherDetail {
  checklistMonth: string
  teacher: TeacherRow
  reports: {
    id: string
    enrollmentId: string
    studentName: string
    session: number
    date: string
    approved: boolean
  }[]
  overdueMeetings: TeacherMeetingRow[]
  observations: {
    id: string
    observedOn: string
    total: number | null
    max: number
    band: string | null
    status: string
  }[]
}
