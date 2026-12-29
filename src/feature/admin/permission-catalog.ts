import type { PermissionFlags } from "./types"

/**
 * Roles & permissions in plain words. Every permission area the backend enforces, grouped by the
 * same sections as the sidebar, with an English and a Myanmar name — the UI never shows a code.
 */
export interface PermissionArea {
  module: string
  label: string
  labelMy: string
  /** One line: what this area lets someone do. */
  hint?: string
}

export interface PermissionSection {
  title: string
  titleMy: string
  areas: PermissionArea[]
  /** Shown collapsed with "Usually Admin only". */
  adminOnly?: boolean
}

export const PERMISSION_SECTIONS: PermissionSection[] = [
  {
    title: "New families",
    titleMy: "မိသားစုအသစ်များ",
    areas: [
      {
        module: "inquiries",
        label: "Inquiries",
        labelMy: "စုံစမ်းမေးမြန်းမှုများ",
      },
      {
        module: "trialRequests",
        label: "Trial requests",
        labelMy: "အစမ်းတက်ရောက်ရန် တောင်းဆိုမှုများ",
      },
      {
        module: "enrollment",
        label: "Enrollment",
        labelMy: "စာရင်းသွင်းခြင်း",
      },
      {
        module: "waitlist",
        label: "Waiting list & available classes",
        labelMy: "စောင့်ဆိုင်းစာရင်းနှင့် အခန်းလွတ်များ",
      },
    ],
  },
  {
    title: "Students & parents",
    titleMy: "ကျောင်းသားနှင့် မိဘများ",
    areas: [
      { module: "students", label: "Students", labelMy: "ကျောင်းသားများ" },
      { module: "parents", label: "Parents", labelMy: "မိဘများ" },
      {
        module: "child",
        label: "My child (parent app)",
        labelMy: "ကျွန်ုပ်၏ကလေး (မိဘအက်ပ်)",
      },
      {
        module: "tickets",
        label: "Parent requests",
        labelMy: "မိဘတောင်းဆိုချက်များ",
      },
      {
        module: "comms",
        label: "Parent contact log",
        labelMy: "မိဘဆက်သွယ်မှုမှတ်တမ်း",
      },
      { module: "membership", label: "Membership", labelMy: "အသင်းဝင်" },
      { module: "royal", label: "Royal Club", labelMy: "Royal Club" },
      { module: "rewards", label: "Awards", labelMy: "ဆုများ" },
    ],
  },
  {
    title: "Classes & attendance",
    titleMy: "အတန်းနှင့် တက်ရောက်မှု",
    areas: [
      { module: "attendance", label: "Attendance", labelMy: "တက်ရောက်မှု" },
      {
        module: "sessionFinish",
        label: "Finish a class (attendance, checklist, report)",
        labelMy: "အတန်းပြီးဆုံးခြင်း (တက်ရောက်မှု၊ စစ်ဆေးစာရင်း၊ အစီရင်ခံစာ)",
      },
      {
        module: "dailyChecklist",
        label: "Daily checklist records",
        labelMy: "နေ့စဉ်စစ်ဆေးစာရင်း မှတ်တမ်းများ",
      },
      {
        module: "leave",
        label: "Leave & On hold",
        labelMy: "ခွင့်နှင့် ခေတ္တရပ်နားခြင်း",
      },
      {
        module: "classes",
        label: "Classes & class-time changes",
        labelMy: "အတန်းများနှင့် အချိန်ပြောင်းခြင်း",
      },
      { module: "schedule", label: "Schedule", labelMy: "အချိန်ဇယား" },
      {
        module: "calendar",
        label: "School calendar",
        labelMy: "ကျောင်းပြက္ခဒိန်",
      },
    ],
  },
  {
    title: "Fees & payments",
    titleMy: "ကျောင်းလခနှင့် ငွေပေးချေမှု",
    areas: [
      {
        module: "payments",
        label: "Fees & payments",
        labelMy: "ကျောင်းလခနှင့် ငွေပေးချေမှု",
      },
      {
        module: "renewal",
        label: "Renewal follow-up",
        labelMy: "သက်တမ်းတိုးခြင်း နောက်ဆက်တွဲ",
      },
    ],
  },
  {
    title: "Learning & progress",
    titleMy: "သင်ယူမှုနှင့် တိုးတက်မှု",
    areas: [
      { module: "da", label: "DA test", labelMy: "DA စစ်ဆေးမှု" },
      {
        module: "daReview",
        label: "DA review (check results)",
        labelMy: "DA ရလဒ်စစ်ဆေးခြင်း",
      },
      {
        module: "reports",
        label: "Progress reports",
        labelMy: "တိုးတက်မှုအစီရင်ခံစာများ",
      },
      {
        module: "aiSummary",
        label: "Progress summary (AI draft)",
        labelMy: "တိုးတက်မှုအကျဉ်းချုပ် (AI မူကြမ်း)",
      },
      {
        module: "ptmNotes",
        label: "Parent meeting notes",
        labelMy: "မိဘတွေ့ဆုံပွဲ မှတ်စုများ",
      },
      {
        module: "standardizedTests",
        label: "Standardized tests",
        labelMy: "စံသတ်မှတ်စာမေးပွဲများ",
      },
      {
        module: "lessons",
        label: "Curriculum (lessons)",
        labelMy: "သင်ရိုးညွှန်းတမ်း (သင်ခန်းစာများ)",
      },
      {
        module: "lessonProgress",
        label: "Curriculum & lesson progress",
        labelMy: "သင်ရိုးနှင့် သင်ခန်းစာ တိုးတက်မှု",
      },
    ],
  },
  {
    title: "Teachers",
    titleMy: "ဆရာ/ဆရာမများ",
    areas: [
      {
        module: "teachers",
        label: "Instructor list",
        labelMy: "ဆရာ/ဆရာမ စာရင်း",
      },
      {
        module: "instructorProfile",
        label: "Instructor timeline & star level",
        labelMy: "ဆရာ/ဆရာမ ကြယ်အဆင့်နှင့် အချိန်ဇယား",
      },
      {
        module: "starEvaluation",
        label: "Star evaluations",
        labelMy: "ကြယ်အဆင့် အကဲဖြတ်ခြင်း",
      },
      {
        module: "surpriseObservation",
        label: "Lesson observations",
        labelMy: "သင်ခန်းစာ လေ့လာစောင့်ကြည့်ခြင်း",
      },
      {
        module: "retention",
        label: "Retention by teacher",
        labelMy: "ဆရာအလိုက် ထိန်းသိမ်းမှု",
      },
    ],
  },
  {
    title: "Sales & reports",
    titleMy: "အရောင်းနှင့် အစီရင်ခံစာများ",
    areas: [
      {
        module: "sales",
        label: "Sales targets & incentives",
        labelMy: "အရောင်းပစ်မှတ်နှင့် ဆုကြေး",
      },
      {
        module: "kpi",
        label: "KPI & channels",
        labelMy: "KPI နှင့် ချန်နယ်များ",
      },
      { module: "reportsHub", label: "Reports", labelMy: "အစီရင်ခံစာများ" },
    ],
  },
  {
    title: "Settings",
    titleMy: "ဆက်တင်များ",
    adminOnly: true,
    areas: [
      {
        module: "admin",
        label: "Business rules, leave types, staff, roles, branches, audit log",
        labelMy:
          "လုပ်ငန်းစည်းမျဉ်း၊ ခွင့်အမျိုးအစား၊ ဝန်ထမ်း၊ ရာထူး၊ ဌာနခွဲ၊ စာရင်းစစ်မှတ်တမ်း",
      },
      {
        module: "checklistSettings",
        label: "Daily checklist settings",
        labelMy: "နေ့စဉ်စစ်ဆေးစာရင်း ဆက်တင်",
      },
      {
        module: "ptmSettings",
        label: "Parent meeting settings",
        labelMy: "မိဘတွေ့ဆုံပွဲ ဆက်တင်",
      },
      {
        module: "evaluationSettings",
        label: "Evaluation forms & targets",
        labelMy: "အကဲဖြတ်ပုံစံနှင့် ပစ်မှတ်များ",
      },
    ],
  },
]

export const AREA_BY_MODULE = new Map(
  PERMISSION_SECTIONS.flatMap((s) => s.areas.map((a) => [a.module, a] as const))
)

/** One line per built-in role, in plain words (English, Myanmar). */
export const ROLE_DESCRIPTION: Record<string, [string, string]> = {
  EXECUTIVE: [
    "Sees every branch and approves Special cases, refunds and reports. No data entry or setup.",
    "ဌာနခွဲအားလုံးကို ကြည့်ရှုပြီး အထူးကိစ္စ၊ ငွေပြန်အမ်းခြင်းနှင့် အစီရင်ခံစာများကို အတည်ပြုသည်။",
  ],
  ADMINISTRATION: [
    "Sets up the system: staff accounts, roles and business rules. Full access everywhere.",
    "စနစ်ကို ပြင်ဆင်သည် — ဝန်ထမ်းအကောင့်၊ ရာထူးနှင့် လုပ်ငန်းစည်းမျဉ်းများ။",
  ],
  BRANCH_MANAGEMENT: [
    "Runs one branch: approves leave and reports, watches attendance and retention.",
    "ဌာနခွဲတစ်ခုကို စီမံသည် — ခွင့်နှင့် အစီရင်ခံစာများ အတည်ပြုသည်။",
  ],
  SALES_MANAGEMENT: [
    "Leads the sales team: sees every inquiry, reassigns them and tracks targets.",
    "အရောင်းအဖွဲ့ကို ဦးဆောင်သည် — စုံစမ်းမှုအားလုံးကို ကြည့်ပြီး လွှဲပြောင်းပေးသည်။",
  ],
  SALES: [
    "Works their own inquiries, from first contact to enrollment.",
    "မိမိ၏ စုံစမ်းမှုများကို ပထမဆက်သွယ်မှုမှ စာရင်းသွင်းသည်အထိ ဆောင်ရွက်သည်။",
  ],
  RELATIONSHIP_SALES: [
    "Follows up renewals and payments ending soon for their branch.",
    "မိမိဌာနခွဲ၏ သက်တမ်းတိုးခြင်းနှင့် ငွေပေးချေရန်နီးလာသူများကို ဆက်သွယ်သည်။",
  ],
  OPERATIONS: [
    "Enters leave, payments and parent requests for their branch.",
    "မိမိဌာနခွဲ၏ ခွင့်၊ ငွေပေးချေမှုနှင့် မိဘတောင်းဆိုချက်များကို ထည့်သွင်းသည်။",
  ],
  TEACHING_APPROVAL: [
    "Teaches, and approves the branch's progress reports and DA results.",
    "သင်ကြားပြီး ဌာနခွဲ၏ တိုးတက်မှုအစီရင်ခံစာနှင့် DA ရလဒ်များကို အတည်ပြုသည်။",
  ],
  TEACHING: [
    "Teaches their own classes: attendance, reports and DA tests.",
    "မိမိအတန်းများကို သင်ကြားသည် — တက်ရောက်မှု၊ အစီရင်ခံစာနှင့် DA။",
  ],
  PARENT_PORTAL: [
    "Parents: see their own children, ask for leave and answer renewals.",
    "မိဘများ — မိမိကလေးများကို ကြည့်ရှု၊ ခွင့်တောင်းပြီး သက်တမ်းတိုးခြင်းကို ဖြေကြားသည်။",
  ],
}

export const SCOPE_OPTIONS: {
  value: string
  label: string
  labelMy: string
}[] = [
  { value: "ALL_BRANCHES", label: "All branches", labelMy: "ဌာနခွဲအားလုံး" },
  { value: "OWN_BRANCH", label: "Own branch", labelMy: "မိမိဌာနခွဲ" },
  { value: "OWN_CLASSES", label: "Own classes", labelMy: "မိမိအတန်းများ" },
  { value: "OWN_CHILDREN", label: "Own children", labelMy: "မိမိကလေးများ" },
]

/** The access levels shown instead of V / C / E / A. */
export type AccessLevel = "none" | "view" | "viewApprove" | "edit" | "approve"

export const LEVELS: {
  value: AccessLevel
  label: string
  labelMy: string
  flags: PermissionFlags
}[] = [
  {
    value: "none",
    label: "No access",
    labelMy: "ဝင်ခွင့်မရှိ",
    flags: { view: false, create: false, edit: false, approve: false },
  },
  {
    value: "view",
    label: "View only",
    labelMy: "ကြည့်ရုံသာ",
    flags: { view: true, create: false, edit: false, approve: false },
  },
  {
    value: "viewApprove",
    label: "View & approve",
    labelMy: "ကြည့်ပြီး အတည်ပြု",
    flags: { view: true, create: false, edit: false, approve: true },
  },
  {
    value: "edit",
    label: "Can edit",
    labelMy: "ပြင်ဆင်နိုင်",
    flags: { view: true, create: true, edit: true, approve: false },
  },
  {
    value: "approve",
    label: "Can edit & approve",
    labelMy: "ပြင်ဆင်ပြီး အတည်ပြုနိုင်",
    flags: { view: true, create: true, edit: true, approve: true },
  },
]

const LEVEL_BY_VALUE = new Map(LEVELS.map((l) => [l.value, l]))
export const levelLabel = (v: AccessLevel) => LEVEL_BY_VALUE.get(v)!.label
export const levelFlags = (v: AccessLevel) => LEVEL_BY_VALUE.get(v)!.flags

const same = (a: PermissionFlags, b: PermissionFlags) =>
  a.view === b.view &&
  a.create === b.create &&
  a.edit === b.edit &&
  a.approve === b.approve

/**
 * The level a stored row shows as. A few rows hold an in-between mix (e.g. create without edit);
 * those show as the nearest level and are marked `custom` — saving leaves them exactly as stored
 * unless the admin picks a new level.
 */
export function levelOf(f: PermissionFlags | undefined): {
  level: AccessLevel
  custom: boolean
} {
  const flags = f ?? LEVELS[0].flags
  const exact = LEVELS.find((l) => same(l.flags, flags))
  if (exact) return { level: exact.value, custom: false }
  if (!flags.view && !flags.create && !flags.edit && !flags.approve)
    return { level: "none", custom: false }
  if (flags.create || flags.edit)
    return { level: flags.approve ? "approve" : "edit", custom: true }
  return { level: flags.approve ? "viewApprove" : "view", custom: true }
}

/** "vcea" letters (backend defaults) → flags. */
export function flagsOfLetters(l: string | undefined): PermissionFlags {
  const s = l ?? ""
  return {
    view: s.includes("v"),
    create: s.includes("c"),
    edit: s.includes("e"),
    approve: s.includes("a"),
  }
}

/** Compare-roles icons: ✓ view, ✎ edit, ★ approve. */
export function levelIcon(level: AccessLevel): string {
  switch (level) {
    case "none":
      return ""
    case "view":
      return "✓"
    case "viewApprove":
      return "✓★"
    case "edit":
      return "✎"
    case "approve":
      return "✎★"
  }
}
