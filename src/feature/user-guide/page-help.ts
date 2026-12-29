import { DEV_MODULES } from "./content-development"
import { MODULES, type Bi } from "./content"

export interface PageHelp {
  purpose: Bi
  /** The guide row this page links to (`/guide#m-<key>`). */
  guideKey: string
}

/** Pages with no module row of their own in the guide. */
const EXTRA: Record<string, PageHelp> = {
  "/admin/permissions": {
    purpose: [
      "Who can do what: each role's access, area by area.",
      "မည်သူ ဘာလုပ်နိုင်သည် — ရာထူးတစ်ခုချင်း၏ ဝင်ခွင့်။",
    ],
    guideKey: "permissions",
  },
  "/admin/users": {
    purpose: [
      "Staff accounts: add people, set their job title and branch.",
      "ဝန်ထမ်းအကောင့်များ — လူသစ်ထည့်ပြီး ရာထူးနှင့် ဌာနခွဲ သတ်မှတ်ရန်။",
    ],
    guideKey: "users",
  },
  "/admin/leave-types": {
    purpose: [
      "Leave and On hold allowances for each package.",
      "ပက်ကေ့ချ်တစ်ခုချင်း၏ ခွင့်နှင့် ခေတ္တရပ်နားခွင့်။",
    ],
    guideKey: "leaveTypes",
  },
  "/admin/branches": {
    purpose: ["Branches and their rooms.", "ဌာနခွဲများနှင့် အခန်းများ။"],
    guideKey: "settings-branches",
  },
  "/admin/audit": {
    purpose: [
      "Every change made in the system, who made it and when.",
      "စနစ်တွင် ပြုလုပ်ခဲ့သော ပြောင်းလဲမှုတိုင်း — မည်သူ၊ မည်သည့်အချိန်။",
    ],
    guideKey: "settings-audit",
  },
  "/class-changes": {
    purpose: [
      "Requests to move a child to another class time.",
      "ကလေးကို အခြားအတန်းချိန်သို့ ပြောင်းရန် တောင်းဆိုမှုများ။",
    ],
    guideKey: "classes",
  },
  "/curriculum/this-week": {
    purpose: [
      "What each of your classes teaches this week, with its points, activities and materials.",
      "သင့်အတန်းတစ်ခုစီ ဤအပတ် သင်မည့်အကြောင်းအရာ၊ အမှတ်ပေးချက်၊ လုပ်ဆောင်ချက် နှင့် ပစ္စည်းများ။",
    ],
    guideKey: "thisWeek",
  },
  "/parent-meetings": {
    purpose: [
      "Parent-Teacher Meetings that are due, and their notes.",
      "ရက်ရောက်နေသော မိဘ-ဆရာ တွေ့ဆုံပွဲများနှင့် မှတ်စုများ။",
    ],
    guideKey: "ptmNotes",
  },
}

const ALL = { ...MODULES, ...DEV_MODULES }

/** Plain page paths (no ":param", no "→ tab") from the guide's own module list, plus EXTRA. */
const BY_PATH: Record<string, PageHelp> = {
  ...Object.fromEntries(
    Object.entries(ALL)
      .filter(([, m]) => /^\/[a-z0-9/-]*$/.test(m.path))
      .map(([key, m]) => [m.path, { purpose: m.desc, guideKey: key }])
  ),
  ...EXTRA,
}

/** The help for the page at this pathname: exact match first, then the longest parent path. */
export function pageHelpFor(pathname: string): PageHelp | null {
  if (BY_PATH[pathname]) return BY_PATH[pathname]
  const parent = Object.keys(BY_PATH)
    .filter((p) => pathname.startsWith(p + "/"))
    .sort((a, b) => b.length - a.length)[0]
  return parent ? BY_PATH[parent] : null
}
