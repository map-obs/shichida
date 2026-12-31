import { MOCK_STAFF } from "@/feature/settings/staff-accounts/mock-data"
import { MOCK_BRANCHES } from "@/feature/settings/branches/mock-data"
import { JOB_TITLE_LABEL, PERMISSION_SET_LABEL } from "./labels"
import { PERMISSION_SECTIONS, flagsOfLetters } from "./permission-catalog"
import {
  PERMISSION_SETS,
  type AccessPageData,
  type JobTitleMapping,
  type Permission,
  type PermissionSetView,
} from "./types"
import type { DataScope, Role } from "@/feature/settings/staff-accounts/types"

const MODULES = PERMISSION_SECTIONS.flatMap((s) => s.areas.map((a) => a.module))

/**
 * "vcea" letters per module, as the backend ships them. Only granted modules are listed —
 * anything missing means no access. Mirrors the real defaults closely enough for the mock.
 */
const ALL_VIEW: Record<string, string> = Object.fromEntries(
  MODULES.map((m) => [m, "v"])
)

const DEFAULTS: Record<string, Record<string, string>> = {
  EXECUTIVE: {
    ...ALL_VIEW,
    leave: "va",
    payments: "va",
    renewal: "va",
    reports: "va",
    daReview: "va",
    retention: "va",
    admin: "",
    checklistSettings: "",
    ptmSettings: "",
    evaluationSettings: "",
    aiSummary: "",
  },
  ADMINISTRATION: {
    ...ALL_VIEW,
    admin: "vcea",
    checklistSettings: "vcea",
    ptmSettings: "vcea",
    evaluationSettings: "vcea",
    comms: "vce",
  },
  BRANCH_MANAGEMENT: {
    inquiries: "v",
    trialRequests: "v",
    enrollment: "v",
    waitlist: "v",
    students: "v",
    parents: "v",
    tickets: "v",
    comms: "v",
    membership: "v",
    royal: "v",
    rewards: "v",
    attendance: "v",
    sessionFinish: "v",
    dailyChecklist: "v",
    leave: "va",
    classes: "v",
    schedule: "v",
    calendar: "v",
    payments: "v",
    renewal: "v",
    da: "v",
    daReview: "va",
    reports: "va",
    ptmNotes: "v",
    standardizedTests: "v",
    teachers: "v",
    instructorProfile: "v",
    starEvaluation: "v",
    surpriseObservation: "v",
    retention: "va",
    sales: "v",
    kpi: "v",
    reportsHub: "v",
    lessons: "v",
    lessonProgress: "v",
  },
  SALES_MANAGEMENT: {
    inquiries: "vcea",
    trialRequests: "v",
    enrollment: "v",
    waitlist: "v",
    students: "v",
    parents: "v",
    tickets: "v",
    comms: "v",
    membership: "v",
    royal: "v",
    rewards: "v",
    payments: "v",
    renewal: "v",
    reportsHub: "v",
    sales: "vcea",
    kpi: "vcea",
    schedule: "v",
    calendar: "v",
  },
  SALES: {
    inquiries: "vcea",
    trialRequests: "vc",
    enrollment: "vcea",
    waitlist: "vcea",
    students: "v",
    parents: "v",
    tickets: "vc",
    comms: "vce",
    membership: "v",
    royal: "v",
    rewards: "v",
    payments: "v",
    renewal: "v",
    reportsHub: "v",
    schedule: "v",
    calendar: "v",
  },
  RELATIONSHIP_SALES: {
    students: "v",
    parents: "v",
    tickets: "vc",
    comms: "vce",
    membership: "v",
    royal: "v",
    rewards: "v",
    payments: "v",
    renewal: "vce",
    schedule: "v",
    calendar: "v",
    reportsHub: "v",
  },
  OPERATIONS: {
    students: "v",
    parents: "v",
    tickets: "vcea",
    comms: "vcea",
    membership: "vcea",
    royal: "v",
    rewards: "v",
    attendance: "v",
    dailyChecklist: "v",
    leave: "vcea",
    classes: "v",
    schedule: "v",
    calendar: "v",
    payments: "vcea",
    renewal: "v",
    reportsHub: "v",
  },
  TEACHING_APPROVAL: {
    students: "v",
    parents: "v",
    tickets: "v",
    comms: "v",
    attendance: "vcea",
    sessionFinish: "vcea",
    dailyChecklist: "vcea",
    leave: "va",
    classes: "v",
    schedule: "v",
    calendar: "v",
    da: "vcea",
    daReview: "va",
    reports: "va",
    ptmNotes: "vcea",
    standardizedTests: "v",
    lessons: "vcea",
    lessonProgress: "v",
    teachers: "v",
    instructorProfile: "v",
    starEvaluation: "v",
    surpriseObservation: "va",
    retention: "v",
    reportsHub: "v",
  },
  TEACHING: {
    students: "v",
    parents: "v",
    comms: "v",
    attendance: "vcea",
    sessionFinish: "vcea",
    dailyChecklist: "vcea",
    classes: "v",
    schedule: "v",
    calendar: "v",
    da: "vcea",
    reports: "vce",
    ptmNotes: "vcea",
    standardizedTests: "v",
    lessons: "vcea",
    lessonProgress: "v",
    teachers: "v",
    instructorProfile: "v",
    starEvaluation: "v",
    surpriseObservation: "v",
    reportsHub: "v",
  },
  PARENT_PORTAL: {
    child: "v",
    tickets: "vc",
    comms: "v",
    membership: "v",
    royal: "v",
    rewards: "v",
    attendance: "v",
    leave: "vc",
    schedule: "v",
    calendar: "v",
    payments: "v",
    renewal: "vc",
    da: "v",
    reports: "v",
    lessons: "v",
  },
}

/** Custom role shipped with the mock: "Branch accountant". */
const CUSTOM_ROLE_KEY = "ROLE_ACCOUNTANT"

const DEFAULT_SCOPES: Record<string, DataScope> = {
  EXECUTIVE: "ALL_BRANCHES",
  ADMINISTRATION: "ALL_BRANCHES",
  BRANCH_MANAGEMENT: "OWN_BRANCH",
  SALES_MANAGEMENT: "ALL_BRANCHES",
  SALES: "OWN_BRANCH",
  RELATIONSHIP_SALES: "OWN_BRANCH",
  OPERATIONS: "OWN_BRANCH",
  TEACHING_APPROVAL: "OWN_BRANCH",
  TEACHING: "OWN_CLASSES",
  PARENT_PORTAL: "OWN_CHILDREN",
  [CUSTOM_ROLE_KEY]: "OWN_BRANCH",
}

const MAPPINGS: JobTitleMapping[] = [
  { jobTitle: "CEO", permissionSet: "EXECUTIVE", dataScope: "ALL_BRANCHES" },
  { jobTitle: "CO", permissionSet: "EXECUTIVE", dataScope: "ALL_BRANCHES" },
  { jobTitle: "ADMIN", permissionSet: "ADMINISTRATION", dataScope: "ALL_BRANCHES" },
  { jobTitle: "CENTER_MANAGER", permissionSet: "BRANCH_MANAGEMENT", dataScope: "OWN_BRANCH" },
  { jobTitle: "SALE_MANAGER", permissionSet: "SALES_MANAGEMENT", dataScope: "ALL_BRANCHES" },
  { jobTitle: "SALE", permissionSet: "SALES", dataScope: "OWN_BRANCH" },
  { jobTitle: "RM", permissionSet: "RELATIONSHIP_SALES", dataScope: "OWN_BRANCH" },
  { jobTitle: "CS", permissionSet: "OPERATIONS", dataScope: "OWN_BRANCH" },
  { jobTitle: "HI", permissionSet: "TEACHING_APPROVAL", dataScope: "OWN_BRANCH" },
  { jobTitle: "INSTRUCTOR", permissionSet: "TEACHING", dataScope: "OWN_CLASSES" },
  { jobTitle: "PARENT", permissionSet: "PARENT_PORTAL", dataScope: "OWN_CHILDREN" },
]

const CUSTOM_DEFAULTS: Record<string, string> = {
  students: "v",
  parents: "v",
  comms: "v",
  payments: "vcea",
  renewal: "vce",
  sales: "v",
  kpi: "v",
  reportsHub: "v",
}

const defaultsFor = (key: string): Record<string, string> =>
  key === CUSTOM_ROLE_KEY ? CUSTOM_DEFAULTS : (DEFAULTS[key] ?? {})

const permissionRows = (permissionSet: string): Permission[] =>
  MODULES.map((module) => {
    const f = flagsOfLetters(defaultsFor(permissionSet)[module])
    return {
      id: `${permissionSet}:${module}`,
      permissionSet,
      module,
      view: f.view,
      create: f.create,
      edit: f.edit,
      approve: f.approve,
    }
  })

const ALL_ROLE_KEYS = [...PERMISSION_SETS, CUSTOM_ROLE_KEY]

const effectiveSet = (u: (typeof MOCK_STAFF.users)[number]): string =>
  u.permissionSetKey ??
  MAPPINGS.find((m) => m.jobTitle === u.role)?.permissionSet ??
  ""

const staffStats = (key: string) => {
  const members = MOCK_STAFF.users.filter((u) => effectiveSet(u) === key)
  const shortOf = (id: string) =>
    MOCK_BRANCHES.branches.find((b) => b.id === id)?.short ?? id
  const branches = [
    ...new Set(
      members
        .flatMap((u) => [
          u.branch?.short ?? (u.branchId ? shortOf(u.branchId) : null),
          ...(u.extraBranchIds ?? []).map(shortOf),
        ])
        .filter((b): b is string => Boolean(b))
    ),
  ]
  return {
    staffCount: members.length,
    activeStaff: members.filter((u) => u.active).length,
    branches,
  }
}

const ROLE_DEFS: PermissionSetView[] = ALL_ROLE_KEYS.map((key) => {
  const jobTitles = MAPPINGS.filter((m) => m.permissionSet === key).map(
    (m) => m.jobTitle
  )
  const builtIn = key !== CUSTOM_ROLE_KEY
  const custom = key === CUSTOM_ROLE_KEY
  return {
    key,
    label: custom ? "Branch accountant" : (PERMISSION_SET_LABEL[key] ?? key),
    description: custom
      ? "Handles branch payments, renewals and sales figures."
      : null,
    builtIn,
    jobTitles,
    ...staffStats(key),
  }
})

export const MOCK_ACCESS_PAGE: AccessPageData = {
  mappings: MAPPINGS,
  permissions: ALL_ROLE_KEYS.flatMap(permissionRows),
  permissionSets: [...PERMISSION_SETS, CUSTOM_ROLE_KEY],
  permissionSetDefs: ROLE_DEFS,
  modules: MODULES,
  jobTitleLabels: { ...JOB_TITLE_LABEL },
  defaults: Object.fromEntries(ALL_ROLE_KEYS.map((k) => [k, defaultsFor(k)])),
  defaultScopes: DEFAULT_SCOPES,
}
