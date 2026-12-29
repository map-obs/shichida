// The guide's order — the same for every role, following how the work flows:
//   1 Getting started · 2 Your daily tasks · 3 Step-by-step guides (New families → Classes &
//   attendance → Fees & payments → Learning & progress → Renewal & retention → Reports, then
//   Teachers and Settings) · 4 Rules & policies · 5 FAQ.
import type { Bi, GuideRole, GuideSection } from "./content"
import { DEV_GUIDES } from "./content-development"
import {
  ACCOUNT,
  CURRICULUM,
  THIS_WEEK,
  FEES_DESK,
  LEAVE_DESK,
  ROLE_ACCESS,
  RULES_HOLD,
  RULES_LEAVE,
  RULES_TC,
  SIGN_IN,
  TODAYS_TASKS,
} from "./content-general"

export type Topic =
  | "start"
  | "daily"
  | "families"
  | "classes"
  | "fees"
  | "learning"
  | "renewal"
  | "reports"
  | "teachers"
  | "settings"
  | "rules"

export const CHAPTERS: readonly { id: string; title: Bi; topics: Topic[] }[] = [
  {
    id: "start",
    title: ["Getting started", "စတင်အသုံးပြုခြင်း"],
    topics: ["start"],
  },
  {
    id: "daily",
    title: ["Your daily tasks", "နေ့စဉ်လုပ်ငန်းများ"],
    topics: ["daily"],
  },
  {
    id: "steps",
    title: ["Step-by-step guides", "အဆင့်ဆင့် လမ်းညွှန်"],
    topics: [
      "families",
      "classes",
      "fees",
      "learning",
      "renewal",
      "reports",
      "teachers",
      "settings",
    ],
  },
  {
    id: "rules",
    title: ["Rules & policies", "စည်းမျဉ်းများ နှင့် မူဝါဒများ"],
    topics: ["rules"],
  },
]

export const TOPIC_TITLE: Record<Topic, Bi> = {
  start: ["Getting started", "စတင်အသုံးပြုခြင်း"],
  daily: ["Your daily tasks", "နေ့စဉ်လုပ်ငန်းများ"],
  families: ["New families", "မိသားစုအသစ်များ"],
  classes: ["Classes & attendance", "အတန်းများ နှင့် တက်ရောက်မှု"],
  fees: ["Fees & payments", "သင်တန်းကြေး နှင့် ငွေပေးချေမှု"],
  learning: ["Learning & progress", "သင်ယူမှု နှင့် တိုးတက်မှု"],
  renewal: ["Renewal & retention", "သက်တမ်းတိုး နှင့် ဆက်လက်တက်ရောက်မှု"],
  reports: ["Reports", "အစီရင်ခံစာများ"],
  teachers: ["Teachers", "ဆရာများ"],
  settings: ["Settings", "ဆက်တင်များ"],
  rules: ["Rules & policies", "စည်းမျဉ်းများ နှင့် မူဝါဒများ"],
}

/**
 * Each section's topic, its place inside the topic (workflow order: inquiry → trial → enrollment
 * form → school visit → enroll; attendance → finish session → leave → make-ups …) and the pages
 * it explains (the page's guide key — a page's "How to" link opens the first matching section).
 * Keyed by the section's English title.
 */
const META: Record<string, { topic: Topic; rank: number; pages: string[] }> = {
  // Getting started
  "Sign in and find your way": { topic: "start", rank: 1, pages: [] },
  "Your account": { topic: "start", rank: 2, pages: ["account"] },
  "Your role and what you can see": { topic: "start", rank: 3, pages: [] },
  "Using the system on your phone": { topic: "start", rank: 4, pages: [] },
  // Daily tasks
  "Today's tasks and the red numbers": {
    topic: "daily",
    rank: 1,
    pages: ["notifications"],
  },
  "Your dashboard": { topic: "daily", rank: 2, pages: ["dashboard"] },
  "Branch dashboard": { topic: "daily", rank: 2, pages: ["dashboard"] },
  "Operations dashboard": { topic: "daily", rank: 2, pages: ["dashboard"] },
  "RM dashboard": { topic: "daily", rank: 2, pages: ["dashboard"] },
  "Sales dashboard": { topic: "daily", rank: 2, pages: ["dashboard"] },
  "Sales management dashboard": {
    topic: "daily",
    rank: 2,
    pages: ["dashboard"],
  },
  "Management dashboard": { topic: "daily", rank: 2, pages: ["dashboard"] },
  "Management view and approvals": {
    topic: "daily",
    rank: 3,
    pages: ["classes"],
  },
  "Parent home": { topic: "daily", rank: 2, pages: ["dashboard", "child"] },
  "Overdue tasks": { topic: "daily", rank: 4, pages: [] },
  // New families: inquiry → trial → enrollment form → school visit → enroll
  Inquiries: { topic: "families", rank: 1, pages: ["inquiries"] },
  "Registration paths": {
    topic: "families",
    rank: 2,
    pages: ["inquiries", "trialRequests"],
  },
  "DA result and sharing it": { topic: "families", rank: 3, pages: [] },
  "Send the Enrollment Form to the parent": {
    topic: "families",
    rank: 4,
    pages: [],
  },
  "School Visit and the child's nickname": {
    topic: "families",
    rank: 5,
    pages: [],
  },
  "Confirm the school visit (after registration)": {
    topic: "families",
    rank: 5,
    pages: [],
  },
  "School Visit and the check before the first class": {
    topic: "families",
    rank: 6,
    pages: ["enrollment"],
  },
  "Filter the available classes": {
    topic: "families",
    rank: 7,
    pages: ["waitlist"],
  },
  Enrollment: { topic: "families", rank: 8, pages: ["enrollment"] },
  "Royal Club special placement": {
    topic: "families",
    rank: 9,
    pages: ["membership"],
  },
  "New student's first class": { topic: "families", rank: 10, pages: [] },
  // Classes & attendance: attendance → finish session → leave & On hold → make-ups
  Students: { topic: "classes", rank: 1, pages: ["students", "parents"] },
  "Session view and the lesson plan": {
    topic: "classes",
    rank: 2,
    pages: ["schedule", "calendar"],
  },
  "Correct attendance": { topic: "classes", rank: 3, pages: ["attendance"] },
  "Finish session — attendance, checklist, report": {
    topic: "classes",
    rank: 4,
    pages: ["sessionFinish", "attendance", "dailyChecklist"],
  },
  "Finish a session for an instructor": {
    topic: "classes",
    rank: 4,
    pages: ["sessionFinish", "attendance"],
  },
  "Leave and On hold requests": { topic: "classes", rank: 5, pages: ["leave"] },
  "Leave requests": { topic: "classes", rank: 5, pages: ["leave"] },
  Leave: { topic: "classes", rank: 5, pages: ["leave"] },
  // Fees
  "Fees due, payments to verify and refunds": {
    topic: "fees",
    rank: 1,
    pages: ["payments"],
  },
  "Fees & payments": { topic: "fees", rank: 1, pages: ["payments"] },
  // Learning & progress: DA test → progress reports → parent meetings
  "DA tests": { topic: "learning", rank: 1, pages: ["da", "daReview"] },
  "Progress reports": {
    topic: "learning",
    rank: 2,
    pages: ["reports", "aiSummary"],
  },
  "Approve progress reports": {
    topic: "learning",
    rank: 3,
    pages: ["reports"],
  },
  "Send back a report or DA test": {
    topic: "learning",
    rank: 4,
    pages: ["daReview"],
  },
  "Parent-Teacher Meetings (sessions 4 and 11–12)": {
    topic: "learning",
    rank: 5,
    pages: ["ptmNotes"],
  },
  "Parent meetings list": { topic: "learning", rank: 6, pages: ["ptmNotes"] },
  "Read a meeting note": { topic: "learning", rank: 6, pages: ["ptmNotes"] },
  "Parent meetings (read only)": {
    topic: "learning",
    rank: 6,
    pages: ["ptmNotes"],
  },
  "Meeting notes in the parent's history": {
    topic: "learning",
    rank: 7,
    pages: [],
  },
  Curriculum: { topic: "learning", rank: 8, pages: ["lessons"] },
  "This week's lesson": {
    topic: "learning",
    rank: 8,
    pages: ["thisWeek", "lessons"],
  },
  // Renewal & retention: follow-up → payment ending soon → retention by teacher
  Renewal: { topic: "renewal", rank: 1, pages: ["renewal"] },
  "Renewal and the next package": {
    topic: "renewal",
    rank: 1,
    pages: ["renewal"],
  },
  "Parent contact log": { topic: "renewal", rank: 2, pages: ["comms"] },
  "Retention by teacher": { topic: "renewal", rank: 3, pages: [] },
  "Royal Club": {
    topic: "renewal",
    rank: 4,
    pages: ["royal", "club", "membership"],
  },
  // Reports
  "Sales targets": { topic: "reports", rank: 1, pages: ["sales", "kpi"] },
  // Teachers
  "Instructors list": {
    topic: "teachers",
    rank: 1,
    pages: ["instructorProfile"],
  },
  "Your training timeline": {
    topic: "teachers",
    rank: 1,
    pages: ["instructorProfile"],
  },
  "Instructors, timeline and probation": {
    topic: "teachers",
    rank: 2,
    pages: ["instructorProfile"],
  },
  "Instructor development roll-up": {
    topic: "teachers",
    rank: 2,
    pages: ["instructorProfile"],
  },
  "Star evaluation — rate yourself": {
    topic: "teachers",
    rank: 3,
    pages: ["starEvaluation"],
  },
  "Complete a star evaluation": {
    topic: "teachers",
    rank: 3,
    pages: ["starEvaluation"],
  },
  "Surprise lesson observation": {
    topic: "teachers",
    rank: 4,
    pages: ["surpriseObservation"],
  },
  "Lesson observations and tests": {
    topic: "teachers",
    rank: 4,
    pages: ["surpriseObservation", "standardizedTests"],
  },
  "Standardized tests": {
    topic: "teachers",
    rank: 5,
    pages: ["standardizedTests"],
  },
  // Settings
  "The Admin role": { topic: "settings", rank: 1, pages: ["leaveTypes"] },
  "Roles & permissions": { topic: "settings", rank: 2, pages: ["permissions"] },
  "Staff accounts": { topic: "settings", rank: 3, pages: ["users"] },
  "Staff accounts: teaching profile": {
    topic: "settings",
    rank: 4,
    pages: ["users"],
  },
  "Business rules": { topic: "settings", rank: 5, pages: ["admin"] },
  "Daily checklist & parent meetings settings": {
    topic: "settings",
    rank: 6,
    pages: ["checklistSettings", "ptmSettings", "sessionSettings"],
  },
  "Instructor task deadlines": {
    topic: "settings",
    rank: 7,
    pages: ["sessionSettings"],
  },
  "Evaluation forms & targets": {
    topic: "settings",
    rank: 8,
    pages: ["evaluationSettings"],
  },
  // Rules & policies
  "Leave and make-up classes": { topic: "rules", rank: 1, pages: [] },
  "On hold and package expiry": { topic: "rules", rank: 2, pages: [] },
  "Rules (T&C) for parents": { topic: "rules", rank: 3, pages: ["rules"] },
}

/** Sections whose title isn't listed land at the end of the step-by-step guides. */
const FALLBACK = { topic: "settings" as Topic, rank: 99, pages: [] as string[] }

/** Which roles get the extra branch-desk guides. */
const EXTRA: Record<string, GuideSection[]> = {
  cs: [LEAVE_DESK, FEES_DESK],
  cm: [FEES_DESK],
  admin: [LEAVE_DESK, CURRICULUM],
  hi: [CURRICULUM],
  instructor: [THIS_WEEK],
}

/** Rules sections: parents and staff who handle leave see the leave rules too. */
const RULES_FOR: Record<string, GuideSection[]> = {
  parent: [RULES_LEAVE, RULES_HOLD, RULES_TC],
}
const STAFF_RULES = [RULES_LEAVE, RULES_HOLD, RULES_TC]

export interface PlacedSection {
  id: string
  topic: Topic
  pages: string[]
  section: GuideSection
}

export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/** One role's guide, in chapter order. */
export function guideFor(role: GuideRole | undefined): PlacedSection[] {
  const all: GuideSection[] = [
    SIGN_IN,
    ACCOUNT,
    ROLE_ACCESS,
    TODAYS_TASKS,
    ...(role ? role.guides : []),
    ...(role ? (DEV_GUIDES[role.id] ?? []) : []),
    ...(role ? (EXTRA[role.id] ?? []) : []),
    ...(role ? (RULES_FOR[role.id] ?? STAFF_RULES) : STAFF_RULES),
  ]
  const order = CHAPTERS.flatMap((c) => c.topics)
  const seen = new Set<string>()
  return all
    .map((section, i) => {
      const meta = META[section.title[0]] ?? FALLBACK
      return { section, i, ...meta }
    })
    .filter(({ section }) => {
      // The same guide listed twice for a role (e.g. by two sources) shows once.
      const key = section.title[0]
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .sort(
      (a, b) =>
        order.indexOf(a.topic) - order.indexOf(b.topic) ||
        a.rank - b.rank ||
        a.i - b.i
    )
    .map(({ section, topic, pages }) => ({
      id: `g-${slug(section.title[0])}`,
      topic,
      pages,
      section,
    }))
}

/** The section a page's "How to" link opens (by the page's guide key). */
export function sectionForPage(
  placed: PlacedSection[],
  key: string
): PlacedSection | undefined {
  return placed.find((p) => p.pages.includes(key))
}
