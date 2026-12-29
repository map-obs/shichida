// Generated from the published Shichida SMS user guide; edit the text here.
// Each text is [English, Myanmar]. In text, **bold** and [[On-screen label]] are formatted.

export type Bi = readonly [string, string]

export interface GuideSection {
  title: Bi
  isNew: boolean
  phone: boolean
  steps: readonly Bi[]
  callout: Bi | null
  images: readonly { file: string; caption: Bi }[]
}

export interface GuideRole {
  id: string
  /** Default permission set of this job title (the live mapping wins when loaded). */
  set: string
  scope: string
  demo: string
  name: Bi
  short: Bi
  day: readonly Bi[]
  guides: readonly GuideSection[]
}

export interface GuideModule {
  path: string
  name: Bi
  desc: Bi
  isNew: boolean
}

/** Job title (User.role) → guide role id. */
export const ROLE_OF_JOB_TITLE: Record<string, string> = {
  INSTRUCTOR: "instructor",
  HI: "hi",
  CENTER_MANAGER: "cm",
  CS: "cs",
  RM: "rm",
  SALE: "sale",
  SALE_MANAGER: "salemgr",
  CEO: "exec",
  CO: "exec",
  ADMIN: "admin",
  PARENT: "parent",
}

export const SCOPE_LABEL: Record<string, Bi> = {
  ALL_BRANCHES: ["All branches", "ဌာနခွဲအားလုံး"],
  OWN_BRANCH: ["Own branch", "မိမိဌာနခွဲ"],
  OWN_CLASSES: ["Own classes only", "မိမိသင်ကြားသော အတန်းများသာ"],
  OWN_CHILDREN: ["Own children only", "မိမိကလေးများသာ"],
}

export const MODULES: Record<string, GuideModule> = {
  sessionFinish: {
    path: "/session/:class/finish",
    name: ["Finish session", "Finish session (သင်ခန်းစာ ပြီးဆုံးခြင်း)"],
    desc: [
      "After class: attendance → daily checklist → progress report for every student, one Submit.",
      "အတန်းပြီးလျှင် ကလေးတိုင်းအတွက် တက်ရောက်မှု → နေ့စဉ်စစ်ဆေးစာရင်း → တိုးတက်မှုအစီရင်ခံစာ ကို တစ်ကြိမ်တည်း Submit လုပ်ရန်။",
    ],
    isNew: true,
  },
  dailyChecklist: {
    path: "/reports → student",
    name: ["Daily checklist records", "နေ့စဉ်စစ်ဆေးစာရင်း မှတ်တမ်းများ"],
    desc: [
      "The 8-item teaching checklist answered per student, per session; completion rate per instructor.",
      "ကလေးတစ်ဦးချင်း၊ အကြိမ်တိုင်း ဖြေထားသော စစ်ဆေးချက် ၈ ခု နှင့် ဆရာတစ်ဦးချင်း၏ ပြီးစီးမှုနှုန်း။",
    ],
    isNew: true,
  },
  ptmNotes: {
    path: "/parent-meetings",
    name: ["Parent meetings", "မိဘ-ဆရာ တွေ့ဆုံပွဲများ"],
    desc: [
      "The Parent-Teacher Meetings due after session 4 and sessions 11–12, and their internal meeting notes.",
      "သင်ခန်းစာ ၄ ကြိမ် နှင့် ၁၁–၁၂ ကြိမ်ပြီးနောက် ပြုလုပ်ရမည့် မိဘ-ဆရာ တွေ့ဆုံပွဲများ နှင့် အတွင်းသုံး တွေ့ဆုံမှုမှတ်တမ်းများ။",
    ],
    isNew: true,
  },
  ptmSettings: {
    path: "/admin/session-settings",
    name: ["Parent meeting settings", "မိဘတွေ့ဆုံပွဲ ဆက်တင်များ"],
    desc: [
      "Which sessions trigger a meeting, how many days until it is due, on/off.",
      "မည်သည့်အကြိမ်တွင် တွေ့ဆုံပွဲလိုအပ်သည်၊ ရက်မည်မျှအတွင်း ပြုလုပ်ရမည်၊ ဖွင့်/ပိတ်။",
    ],
    isNew: true,
  },
  checklistSettings: {
    path: "/admin/session-settings",
    name: ["Checklist settings", "စစ်ဆေးစာရင်း ဆက်တင်များ"],
    desc: [
      "Edit the daily checklist items, their Myanmar text and which are required.",
      "နေ့စဉ်စစ်ဆေးစာရင်း အချက်များ၊ မြန်မာစာသား နှင့် မဖြစ်မနေဖြေရမည့် အချက်များကို ပြင်ဆင်ရန်။",
    ],
    isNew: true,
  },
  attendance: {
    path: "/attendance",
    name: ["Attendance", "တက်ရောက်မှု"],
    desc: [
      "Today's classes, records by class and student, monthly sheet; correct a recorded session.",
      "ယနေ့အတန်းများ၊ အတန်း/ကလေးအလိုက် မှတ်တမ်း၊ လစဉ်စာရွက်၊ မှတ်ပြီးသော တက်ရောက်မှုကို ပြင်ရန်။",
    ],
    isNew: false,
  },
  reports: {
    path: "/reports",
    name: ["Progress reports", "တိုးတက်မှုအစီရင်ခံစာများ"],
    desc: [
      "Reports per session: Completed → HI approves → discussed with parent → shared.",
      "အကြိမ်အလိုက် အစီရင်ခံစာ — ပြီးစီး → HI အတည်ပြု → မိဘနှင့်ဆွေးနွေး → မိဘထံမျှဝေ။",
    ],
    isNew: false,
  },
  aiSummary: {
    path: "/reports → student",
    name: ["AI progress summary", "AI တိုးတက်မှု အနှစ်ချုပ်"],
    desc: [
      "Drafted section summary in English and Myanmar, approved before sharing.",
      "အင်္ဂလိပ်/မြန်မာ နှစ်ဘာသာ အနှစ်ချုပ်မူကြမ်း — မျှဝေမီ အတည်ပြုရသည်။",
    ],
    isNew: false,
  },
  lessonProgress: {
    path: "/session/:class",
    name: ["Lesson progress", "သင်ခန်းစာ တိုးတက်မှု"],
    desc: [
      "Session view: the lesson plan, activity ticks and per-student ratings.",
      "Session view — သင်ခန်းစာအစီအစဉ်၊ လုပ်ဆောင်ချက်အမှတ်ခြစ် နှင့် ကလေးအလိုက် အဆင့်သတ်မှတ်ချက်။",
    ],
    isNew: false,
  },
  lessons: {
    path: "/curriculum",
    name: ["Curriculum", "သင်ရိုးညွှန်းတမ်း"],
    desc: [
      "Every weekly lesson by age (Year → Month → Week), plus the shared teaching material.",
      "အသက်အလိုက် (နှစ် → လ → အပတ်) အပတ်စဉ် သင်ခန်းစာအားလုံး နှင့် အတူသုံး သင်ကြားရေးပစ္စည်းများ။",
    ],
    isNew: true,
  },
  da: {
    path: "/da",
    name: ["DA test", "DA စစ်ဆေးမှု"],
    desc: [
      "Developmental Assessments, due around sessions 9–10 of each section.",
      "ဖွံ့ဖြိုးမှု အကဲဖြတ်စစ်ဆေးမှု — အပိုင်းတိုင်း၏ ၉–၁၀ ကြိမ်ခန့်တွင်။",
    ],
    isNew: false,
  },
  daReview: {
    path: "/da/review",
    name: ["DA review", "DA ပြန်လည်စစ်ဆေးခြင်း"],
    desc: [
      "Review pre-enrollment DA tests that parents submitted online.",
      "မိဘများ အွန်လိုင်းမှ တင်ထားသော စာရင်းမသွင်းမီ DA စစ်ဆေးမှုများကို စစ်ဆေးရန်။",
    ],
    isNew: false,
  },
  students: {
    path: "/students",
    name: ["Students", "ကျောင်းသားများ"],
    desc: [
      "Student records, enrollments, history.",
      "ကျောင်းသား မှတ်တမ်း၊ စာရင်းသွင်းမှု၊ မှတ်တမ်းဟောင်းများ။",
    ],
    isNew: false,
  },
  parents: {
    path: "/parents",
    name: ["Parents", "မိဘများ"],
    desc: [
      "Family records and contact details.",
      "မိသားစု မှတ်တမ်း နှင့် ဆက်သွယ်ရန် အချက်အလက်။",
    ],
    isNew: false,
  },
  classes: {
    path: "/classes",
    name: ["Classes", "အတန်းများ"],
    desc: [
      "Class slots, rosters, teachers, class-time changes.",
      "အတန်းအချိန်၊ ကျောင်းသားစာရင်း၊ ဆရာ၊ အချိန်ပြောင်းခြင်း။",
    ],
    isNew: false,
  },
  schedule: {
    path: "/schedule",
    name: ["Schedule", "အချိန်ဇယား"],
    desc: [
      "Weekly timetable by room and teacher.",
      "အခန်း/ဆရာ အလိုက် အပတ်စဉ်အချိန်ဇယား။",
    ],
    isNew: false,
  },
  calendar: {
    path: "/calendar",
    name: ["School calendar", "ကျောင်းပြက္ခဒိန်"],
    desc: [
      "Holidays and one-off class changes.",
      "ရုံးပိတ်ရက်များ နှင့် တစ်ကြိမ်တည်း အတန်းပြောင်းလဲမှုများ။",
    ],
    isNew: false,
  },
  leave: {
    path: "/leave",
    name: ["Leave requests", "ခွင့်တောင်းခံမှုများ"],
    desc: [
      "Normal leave, On hold and make-up sessions.",
      "ပုံမှန်ခွင့်၊ On hold နှင့် အစားထိုးသင်ခန်းများ။",
    ],
    isNew: false,
  },
  renewal: {
    path: "/renewal",
    name: ["Renewal", "သင်တန်းသက်တမ်းတိုး"],
    desc: [
      "Follow up packages that are about to end.",
      "ကုန်ဆုံးခါနီး သင်တန်းပက်ကေ့ဂျ်များကို ဆက်သွယ်ရန်။",
    ],
    isNew: false,
  },
  comms: {
    path: "/comms",
    name: ["Parent contact log", "မိဘ ဆက်သွယ်မှု မှတ်တမ်း"],
    desc: [
      "Log calls/Viber with parents; shared meeting notes appear here too.",
      "မိဘများနှင့် ဖုန်း/Viber ဆက်သွယ်မှု မှတ်တမ်း — မျှဝေထားသော တွေ့ဆုံမှုမှတ်တမ်းလည်း ဤနေရာတွင် ပေါ်သည်။",
    ],
    isNew: false,
  },
  rewards: {
    path: "/rewards",
    name: ["Awards", "ဆုများ"],
    desc: [
      "Outstanding student and parent awards.",
      "ထူးချွန်ကျောင်းသား နှင့် မိဘ ဆုများ။",
    ],
    isNew: false,
  },
  royal: {
    path: "/royal",
    name: ["Royal Club", "Royal Club"],
    desc: [
      "Family loyalty points, tiers and events.",
      "မိသားစု အမှတ်များ၊ အဆင့်များ နှင့် ပွဲများ။",
    ],
    isNew: false,
  },
  club: {
    path: "/royal",
    name: ["Club book", "Club စာရင်း"],
    desc: [
      "Long-term / VIP member families.",
      "ရေရှည် / VIP အသင်းဝင် မိသားစုများ။",
    ],
    isNew: false,
  },
  inquiries: {
    path: "/inquiries",
    name: ["Inquiries", "စုံစမ်းမေးမြန်းမှုများ"],
    desc: [
      "Leads from first contact to trial, DA and registration — School Visit hand-over and the parent's Enrollment Form link.",
      "ပထမဆက်သွယ်မှုမှ စမ်းသပ်အတန်း၊ DA နှင့် စာရင်းသွင်းခြင်းအထိ။",
    ],
    isNew: false,
  },
  trialRequests: {
    path: "/trial-requests",
    name: ["Trial requests", "စမ်းသပ်အတန်း တောင်းဆိုမှုများ"],
    desc: [
      "Book trial classes and record the outcome.",
      "စမ်းသပ်အတန်း စီစဉ်ပြီး ရလဒ်မှတ်ရန်။",
    ],
    isNew: false,
  },
  enrollment: {
    path: "/enrollment",
    name: ["Enrollment", "စာရင်းသွင်းခြင်း"],
    desc: [
      "Register a child into a class on a package.",
      "ကလေးကို အတန်းနှင့် ပက်ကေ့ဂျ်တွင် စာရင်းသွင်းရန်။",
    ],
    isNew: false,
  },
  waitlist: {
    path: "/waitlist",
    name: [
      "Waiting list & available classes",
      "စောင့်ဆိုင်းစာရင်း နှင့် နေရာလွတ်အတန်းများ",
    ],
    desc: [
      "Seats on hold and classes with free seats (with filters).",
      "ထိန်းထားသောနေရာများ နှင့် နေရာလွတ်ရှိသော အတန်းများ။",
    ],
    isNew: false,
  },
  sales: {
    path: "/sales",
    name: ["Sales targets", "အရောင်းပစ်မှတ်များ"],
    desc: [
      "Monthly targets, conversion and incentives.",
      "လစဉ်ပစ်မှတ်၊ ပြောင်းလဲနှုန်း နှင့် ဆုကြေး။",
    ],
    isNew: false,
  },
  payments: {
    path: "/fees",
    name: ["Fees & payments", "သင်တန်းကြေး နှင့် ငွေပေးချေမှု"],
    desc: [
      "Receipts, verification, refunds and transfers.",
      "ပြေစာ၊ စစ်ဆေးအတည်ပြုခြင်း၊ ပြန်အမ်းငွေ နှင့် လွှဲပြောင်းမှု။",
    ],
    isNew: false,
  },
  membership: {
    path: "/membership",
    name: ["Membership", "အသင်းဝင်မှု"],
    desc: ["Membership IDs and cards.", "အသင်းဝင် ID နှင့် ကတ်များ။"],
    isNew: false,
  },
  tickets: {
    path: "/tickets",
    name: ["Parent requests", "မိဘ တောင်းဆိုချက်များ"],
    desc: [
      "Questions and requests parents send from their app.",
      "မိဘများ app မှ ပေးပို့သော မေးခွန်းနှင့် တောင်းဆိုချက်များ။",
    ],
    isNew: false,
  },
  kpi: {
    path: "/kpi",
    name: ["KPI & channels", "KPI နှင့် ချန်နယ်များ"],
    desc: [
      "Lead sources and key numbers.",
      "လက်ခံရရှိသော ချန်နယ်များ နှင့် အဓိကကိန်းဂဏန်းများ။",
    ],
    isNew: false,
  },
  reportsHub: {
    path: "/reports-hub",
    name: ["Reports hub", "အစီရင်ခံစာ စုစည်းမှု"],
    desc: ["Exports and management reports.", "ထုတ်ယူနိုင်သော အစီရင်ခံစာများ။"],
    isNew: false,
  },
  admin: {
    path: "/admin",
    name: ["Business rules & settings", "လုပ်ငန်းစည်းမျဉ်းနှင့် ဆက်တင်များ"],
    desc: [
      "Business rules, leave types, staff accounts, roles, branches and the audit log.",
      "စည်းမျဉ်းဆက်တင်များ၊ ဝန်ထမ်းအကောင့်များ၊ ရာထူးနှင့် ခွင့်ပြုချက်များ၊ ဌာနခွဲများ၊ audit log။",
    ],
    isNew: false,
  },
  child: {
    path: "/child",
    name: ["My child", "ကျွန်ုပ်၏ကလေး"],
    desc: [
      "Your child's class, schedule and progress.",
      "ကလေး၏ အတန်း၊ အချိန်ဇယား နှင့် တိုးတက်မှု။",
    ],
    isNew: false,
  },
}

export const ROLES: readonly GuideRole[] = [
  {
    id: "instructor",
    set: "TEACHING",
    scope: "OWN_CLASSES",
    demo: "t2@shichida.demo",
    name: ["Instructor", "ဆရာ/ဆရာမ (Instructor)"],
    short: [
      "Teaches classes, finishes each session, holds parent meetings",
      "အတန်းသင်ကြား၊ အကြိမ်တိုင်း Finish session လုပ်၊ မိဘတွေ့ဆုံပွဲ ပြုလုပ်",
    ],
    day: [
      [
        "Open [[Dashboard]]. **Today's tasks** lists classes to finish, DA tests due, reports to write or share and Parent-Teacher Meetings that are due.",
        "[[Dashboard]] ကိုဖွင့်ပါ။ **Today's tasks** တွင် ပြီးဆုံးရန်ကျန်သော အကြိမ်များ နှင့် ရက်ရောက်/ရက်လွန် မိဘတွေ့ဆုံပွဲများ ပြထားသည်။",
      ],
      [
        "Teach the class using [[Session view]] (lesson plan and activities).",
        "[[Session view]] (သင်ခန်းစာအစီအစဉ်နှင့် လုပ်ဆောင်ချက်များ) ကို သုံး၍ သင်ကြားပါ။",
      ],
      [
        "Straight after class, press [[Finish session]] and complete every student's card on your phone or tablet.",
        "အတန်းပြီးသည်နှင့် [[Finish session]] ကိုနှိပ်ပြီး ကလေးတိုင်း၏ ကတ်ကို ဖုန်း သို့မဟုတ် တက်ဘလက်ဖြင့် ဖြည့်ပါ။",
      ],
      [
        "When a student has finished session 4 (and again after sessions 11–12), hold the Parent-Teacher Meeting within 7 days and share the meeting note.",
        "ကလေးတစ်ဦး သင်ခန်းစာ ၄ ကြိမ်ပြီးလျှင် (၁၁–၁၂ ကြိမ်ပြီးလျှင်လည်း ထပ်မံ၍) ရက် ၇ ရက်အတွင်း မိဘ-ဆရာ တွေ့ဆုံပွဲ ပြုလုပ်ပြီး မှတ်တမ်းကို မျှဝေပါ။",
      ],
    ],
    guides: [
      {
        title: ["When something is sent back", "ပြန်ပို့ခံရသောအခါ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "A report or DA test sent back shows [[Sent back]] with the HI's comment. Correct it and complete / submit it again — it goes back to the HI.",
            "ပြန်ပို့ခံရသော အစီရင်ခံစာ / DA test တွင် HI ၏ မှတ်ချက်နှင့်အတူ [[Sent back]] ဟု ပြသည်။ ပြင်ပြီး ထပ်မံ တင်ပြပါ — HI ထံ ပြန်ရောက်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-sent-back.jpg",
            caption: [
              "A report sent back, with what to correct",
              "ပြင်ရမည့်အချက်ပါ ပြန်ပို့ထားသော အစီရင်ခံစာ",
            ],
          },
        ],
      },
      {
        title: ["New student's first class", "ကျောင်းသားသစ်၏ ပထမဆုံးအတန်း"],
        isNew: true,
        phone: false,
        steps: [
          [
            "On [[Finish session]], a new student's tile says [[First class]] when the DA test or the School Visit is still missing. Teach the class as normal — the RM team follows it up.",
            "[[Finish session]] တွင် DA test သို့မဟုတ် School Visit မပြီးသေးသော ကျောင်းသားသစ်၏ ကတ်တွင် [[First class]] ဟု ပြသည်။ ပုံမှန်အတိုင်း သင်ကြားပါ — RM အဖွဲ့က ဆက်လိုက်ပါမည်။",
          ],
          [
            "The student's page shows [[Before the first class]]; if the DA test is missing, press [[Take DA test]] there.",
            "ကျောင်းသား၏ စာမျက်နှာတွင် [[Before the first class]] ကို ပြသည်။ DA test မပြီးသေးလျှင် ထိုနေရာမှ [[Take DA test]] ကိုနှိပ်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-before-first-class.jpg",
            caption: [
              "Before the first class, on the student page",
              "ကျောင်းသားစာမျက်နှာရှိ ပထမအတန်းမတိုင်မီ စစ်ဆေးချက်",
            ],
          },
        ],
      },
      {
        title: ["Using the system on your phone", "ဖုန်းဖြင့် အသုံးပြုခြင်း"],
        isNew: true,
        phone: true,
        steps: [
          [
            "On a phone, the bar at the bottom takes you to [[Home]], [[Attendance]], [[Students]] and [[Alerts]] in one tap. [[Menu]] opens every other page.",
            "ဖုန်းတွင် အောက်ခြေရှိ ဘားမှ [[Home]]၊ [[Attendance]]၊ [[Students]] နှင့် [[Alerts]] သို့ တစ်ချက်နှိပ်ရုံဖြင့် သွားနိုင်သည်။ အခြားစာမျက်နှာအားလုံးကို [[Menu]] မှ ဖွင့်ပါ။",
          ],
          [
            "Home shows [[Today's classes]] first — press [[Finish session]] there straight after class.",
            "Home တွင် [[Today's classes]] ကို ဦးစွာပြသည် — အတန်းပြီးသည်နှင့် ထိုနေရာမှ [[Finish session]] ကို နှိပ်ပါ။",
          ],
          [
            "Lists (students, reports, DA tests) show one card per child — scroll down; there is nothing hidden to the side.",
            "စာရင်းများ (ကျောင်းသား၊ အစီရင်ခံစာ၊ DA test) တွင် ကလေးတစ်ဦးလျှင် ကတ်တစ်ခုစီ ပြသည် — အောက်သို့ ဆွဲကြည့်ပါ၊ ဘေးဘက်တွင် ဝှက်ထားသည် မရှိပါ။",
          ],
          [
            "On a form page, [[Back]] is at the top and the Save button stays at the bottom of the screen.",
            "ဖောင်စာမျက်နှာတွင် [[Back]] သည် အပေါ်တွင်ရှိပြီး Save ခလုတ်သည် မျက်နှာပြင်အောက်ခြေတွင် အမြဲရှိသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "phone-dashboard.jpg",
            caption: [
              "Dashboard and tab bar on a phone",
              "ဖုန်းပေါ်ရှိ Dashboard နှင့် tab bar",
            ],
          },
        ],
      },
      {
        title: ["Overdue tasks", "ရက်လွန်နေသော လုပ်ငန်းများ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "[[Overdue tasks]] on your dashboard lists every open task with its deadline: overdue first (red), then the ones due soonest.",
            "Dashboard ရှိ [[Overdue tasks]] တွင် ပွင့်နေသော လုပ်ငန်းတိုင်းကို နောက်ဆုံးရက်နှင့်တကွ ပြသည် — ရက်လွန် (အနီ) ကို ဦးစွာ၊ ထို့နောက် အနီးဆုံးရက်ရောက်မည့်အရာများ။",
          ],
          [
            "Deadlines: a session by the class's end time; a Parent-Teacher Meeting by its due date; a DA test by session 10 of the section; sharing a report, self-rating and acknowledging within the days head office sets.",
            "နောက်ဆုံးရက်များ — Finish session သည် အတန်းပြီးချိန်၊ မိဘတွေ့ဆုံပွဲ သည် သတ်မှတ်ရက်၊ DA test သည် အပိုင်း၏ သင်ခန်းစာ ၁၀၊ အစီရင်ခံစာ မျှဝေခြင်း၊ ကိုယ်တိုင်အဆင့်သတ်မှတ်ခြင်း နှင့် အသိအမှတ်ပြုခြင်းတို့သည် ရုံးချုပ်သတ်မှတ်သော ရက်အတွင်း။",
          ],
          [
            "Press [[Open]] to go straight to the task. [[Show all]] lists every upcoming task.",
            "[[Open]] ကိုနှိပ်၍ လုပ်ငန်းသို့ တိုက်ရိုက်သွားပါ။ [[Show all]] ဖြင့် လာမည့်လုပ်ငန်းအားလုံးကို ပြသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "phone-dashboard.jpg",
            caption: ["The Overdue tasks tile", "Overdue tasks အကွက်"],
          },
        ],
      },
      {
        title: ["Your dashboard", "သင်၏ ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "[[Sessions to finish]] counts today's classes and saved drafts not yet submitted.",
            "[[Sessions to finish]] — ယနေ့အတန်းများ နှင့် မတင်သွင်းရသေးသော မူကြမ်းများ။",
          ],
          [
            "[[Parent meetings]] shows meetings due; red means overdue.",
            "[[Parent meetings]] — ပြုလုပ်ရမည့် တွေ့ဆုံပွဲများ၊ အနီရောင်သည် ရက်လွန်ကို ဆိုလိုသည်။",
          ],
          [
            "Each line in **Today's tasks** opens the exact task.",
            "**Today's tasks** ရှိ အတန်းတိုင်းတွင် လုပ်ရမည့်အလုပ်ကို တိုက်ရိုက်ဖွင့်ပေးသော ခလုတ်ပါသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "instructor-dashboard.jpg",
            caption: ["Instructor dashboard", "ဆရာ၏ ပင်မစာမျက်နှာ"],
          },
        ],
      },
      {
        title: [
          "Finish session — attendance, checklist, report",
          "Finish session — တက်ရောက်မှု၊ စစ်ဆေးစာရင်း၊ အစီရင်ခံစာ",
        ],
        isNew: true,
        phone: true,
        steps: [
          [
            "Open [[Finish session]] from the dashboard, [[Attendance]] or [[Session view]]. Tap a student's name at the top to switch cards — what you entered is kept.",
            "Dashboard၊ [[Attendance]] သို့မဟုတ် [[Session view]] မှ [[Finish session]] ကိုဖွင့်ပါ။ အပေါ်ရှိ ကလေးအမည်ကို နှိပ်၍ ကတ်ပြောင်းနိုင်သည် — ဖြည့်ထားသည်များ မပျောက်ပါ။",
          ],
          [
            "**1 Attendance**: choose Present or Absent (absent without leave). Children on leave today aren't on the list — the parent's leave request takes care of them. A child on leave shows as Leave. For Present also choose [[Came with]] (checklist item C4 — asked only here) and arrival.",
            "**၁ တက်ရောက်မှု** — Present သို့မဟုတ် Absent (ခွင့်မတိုင်ဘဲ ပျက်) ကိုရွေးပါ။ ယနေ့ ခွင့်ယူထားသော ကလေးများ စာရင်းတွင် မပါပါ — မိဘ၏ ခွင့်တောင်းခံမှုက အလိုအလျောက် မှတ်ပေးသည်။ ခွင့်ယူထားသော ကလေးကို Leave အဖြစ် ပြသည်။ Present ဖြစ်လျှင် [[Came with]] (စစ်ဆေးချက် C4 — ဤနေရာတွင်သာ မေးသည်) နှင့် ရောက်ရှိချိန်ကို ရွေးပါ။",
          ],
          [
            "**2 Daily checklist** (Present / Make-up only): answer C1–C7. C7 “Record improvement observed today” must be written; C8 is optional.",
            "**၂ နေ့စဉ်စစ်ဆေးစာရင်း** (Present / Make-up သာ) — C1–C7 ကိုဖြေပါ။ C7 “ယနေ့ တိုးတက်မှု” ကို မဖြစ်မနေ ရေးရမည်၊ C8 မှာ မဖြစ်မနေမဟုတ်ပါ။",
          ],
          [
            "**3 Progress report**: rate each activity marked [[In today's plan]] A, B, C or N/A, write the comment and sign with your name.",
            "**၃ တိုးတက်မှုအစီရင်ခံစာ** — [[In today's plan]] ပါသော လုပ်ဆောင်ချက်တိုင်းကို A, B, C သို့မဟုတ် N/A ပေးပါ၊ မှတ်ချက်ရေးပြီး အမည်ဖြင့် လက်မှတ်ထိုးပါ။",
          ],
          [
            "[[Save as draft]] to finish later. [[Submit session]] saves everything at once; if something is missing it names the student and the field.",
            "နောက်မှဆက်ဖြည့်ရန် [[Save as draft]] ကိုနှိပ်ပါ။ [[Submit session]] သည် အားလုံးကို တစ်ကြိမ်တည်း သိမ်းသည်၊ ကျန်နေပါက မည်သည့်ကလေး၏ မည်သည့်အကွက် ဆိုသည်ကို ပြပေးသည်။",
          ],
          [
            "After Submit each report shows “Completed — waiting for HI”. Submitting again updates the same records; it never makes a second report.",
            "Submit ပြီးနောက် အစီရင်ခံစာတိုင်း “Completed — waiting for HI” ဖြစ်သည်။ ထပ်မံ Submit လုပ်ပါက မှတ်တမ်းဟောင်းကိုသာ ပြင်ဆင်ပြီး အစီရင်ခံစာ အသစ်ထပ်မဖြစ်ပါ။",
          ],
        ],
        callout: [
          "Absent, Leave and On hold students need attendance only — no checklist or report.",
          "Absent, Leave နှင့် On hold ကလေးများအတွက် တက်ရောက်မှုသာ မှတ်ရန် — စစ်ဆေးစာရင်း/အစီရင်ခံစာ မလိုပါ။",
        ],
        images: [
          {
            file: "m-finish-1.jpg",
            caption: ["Pick a student", "ကလေးရွေးရန်"],
          },
          {
            file: "m-finish-2.jpg",
            caption: [
              "Attendance and checklist",
              "တက်ရောက်မှုနှင့် စစ်ဆေးစာရင်း",
            ],
          },
          {
            file: "m-finish-3.jpg",
            caption: ["Progress report ratings", "အစီရင်ခံစာ အဆင့်ပေးခြင်း"],
          },
        ],
      },
      {
        title: [
          "Parent-Teacher Meetings (sessions 4 and 11–12)",
          "မိဘ-ဆရာ တွေ့ဆုံပွဲများ (သင်ခန်းစာ ၄ နှင့် ၁၁–၁၂)",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "When session 4 is recorded Present or Make-up, a meeting task appears, due 7 days later. You also get a notification. The sessions 11–12 discussion works the same way, in every section.",
            "အကြိမ် ၄ ကို Present / Make-up ဟု မှတ်ပြီးသည်နှင့် ရက် ၇ ရက်အတွင်း ပြုလုပ်ရမည့် တွေ့ဆုံပွဲအလုပ် ပေါ်လာပြီး အသိပေးချက်လည်း ရရှိမည်။ သင်ခန်းစာ ၁၁–၁၂ ဆွေးနွေးပွဲသည်လည်း section တိုင်းတွင် ဤနည်းအတိုင်း ဖြစ်သည်။",
          ],
          [
            "Open [[Parent meetings]] and press the student under [[Meetings to hold]].",
            "[[Parent meetings]] ကိုဖွင့်ပြီး [[Meetings to hold]] အောက်ရှိ ကလေးကို နှိပ်ပါ။",
          ],
          [
            "Fill in date and time, mode (in person / phone / Viber), who attended, strengths, areas to improve and home practice — in English, Myanmar or both. Add follow-up actions with an owner and date.",
            "ရက်စွဲ/အချိန်၊ နည်းလမ်း (တွေ့ဆုံ / ဖုန်း / Viber)၊ တက်ရောက်သူ၊ အားသာချက်များ၊ တိုးတက်ရန်အချက်များ နှင့် အိမ်တွင်လေ့ကျင့်ရန် ကို အင်္ဂလိပ်၊ မြန်မာ သို့မဟုတ် နှစ်ဘာသာဖြင့် ဖြည့်ပါ။ နောက်ဆက်တွဲလုပ်ရန်များကို တာဝန်ခံ နှင့် ရက်စွဲဖြင့် ထည့်ပါ။",
          ],
          [
            "[[Save as draft]], then [[Share with HI, RM & CM]]. They are notified; the meeting is added to the parent contact log and the task is done.",
            "[[Save as draft]] ပြီးနောက် [[Share with HI, RM & CM]] ကိုနှိပ်ပါ။ ၎င်းတို့ထံ အသိပေးချက်ရောက်ပြီး မိဘဆက်သွယ်မှုမှတ်တမ်းတွင် ထည့်သွင်းကာ အလုပ်ပြီးဆုံးမည်။",
          ],
        ],
        callout: [
          "Meeting notes are internal. Parents never see them in their app.",
          "တွေ့ဆုံမှုမှတ်တမ်းများသည် အတွင်းသုံးသာ ဖြစ်ပြီး မိဘ app တွင် ဘယ်တော့မှ မပေါ်ပါ။",
        ],
        images: [
          {
            file: "instructor-noteform.jpg",
            caption: ["Meeting note form", "တွေ့ဆုံမှုမှတ်တမ်း ပုံစံ"],
          },
        ],
      },
      {
        title: ["Parent meetings list", "မိဘတွေ့ဆုံပွဲ စာရင်း"],
        isNew: false,
        phone: false,
        steps: [
          [
            "[[Meetings to hold]]: open tasks, oldest due first, with Due / Overdue badges.",
            "[[Meetings to hold]] — ရက်စောသည်မှ စ၍ ပြထားသော ပြုလုပ်ရန်ကျန် တွေ့ဆုံပွဲများ (Due / Overdue)။",
          ],
          [
            "[[Meeting notes]]: your drafts and shared notes, with how many recipients have read each one.",
            "[[Meeting notes]] — မူကြမ်း နှင့် မျှဝေပြီး မှတ်တမ်းများ၊ ဖတ်ပြီးသူ အရေအတွက်နှင့်တကွ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "instructor-meetings.jpg",
            caption: ["Parent meetings", "မိဘတွေ့ဆုံပွဲများ"],
          },
        ],
      },
      {
        title: [
          "Session view and the lesson plan",
          "Session view နှင့် သင်ခန်းစာအစီအစဉ်",
        ],
        isNew: false,
        phone: false,
        steps: [
          [
            "Shows the lesson for the session, its full activity plan and evaluation points.",
            "အကြိမ်အလိုက် သင်ခန်းစာ၊ လုပ်ဆောင်ချက်အစီအစဉ် အပြည့်အစုံ နှင့် အကဲဖြတ်ချက်များကို ပြသည်။",
          ],
          [
            "Tick each activity when done — any week of the month, all by month end.",
            "လုပ်ဆောင်ချက်တစ်ခုပြီးတိုင်း အမှတ်ခြစ်ပါ — လ၏ မည်သည့်အပတ်တွင်မဆို၊ လကုန်မတိုင်မီ အားလုံးပြီးရမည်။",
          ],
          [
            "[[Previous session]] / [[Next session]] move between sessions; [[Finish session]] opens the after-class flow.",
            "[[Previous session]] / [[Next session]] ဖြင့် အကြိမ်များကြားသွားနိုင်ပြီး [[Finish session]] ဖြင့် အတန်းပြီးလုပ်ငန်းကို ဖွင့်နိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "instructor-session.jpg",
            caption: ["Session view", "Session view"],
          },
        ],
      },
      {
        title: ["Progress reports", "တိုးတက်မှုအစီရင်ခံစာများ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "One row per student with the stage of their latest report and a badge for each parent-meeting checkpoint (S4, S11–12).",
            "ကလေးတစ်ဦးလျှင် တစ်တန်း — နောက်ဆုံးအစီရင်ခံစာ အဆင့် နှင့် မိဘတွေ့ဆုံပွဲ အမှတ်အသား (S4, S11–12) တစ်ခုစီ၏ badge။",
          ],
          [
            "After the HI approves, record the discussion with the parent, then share the report to the parent app.",
            "HI အတည်ပြုပြီးနောက် မိဘနှင့် ဆွေးနွေးမှုကို မှတ်ပြီး အစီရင်ခံစာကို မိဘ app သို့ မျှဝေပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "instructor-reports.jpg",
            caption: ["Progress reports board", "တိုးတက်မှုအစီရင်ခံစာ ဘုတ်"],
          },
        ],
      },
    ],
  },
  {
    id: "hi",
    set: "TEACHING_APPROVAL",
    scope: "OWN_BRANCH",
    demo: "t1@shichida.demo",
    name: ["Head Instructor (HI)", "ဆရာ/ဆရာမ ခေါင်းဆောင် (HI)"],
    short: [
      "Approves reports, reads meeting notes, watches checklist completion",
      "အစီရင်ခံစာ အတည်ပြု၊ တွေ့ဆုံမှုမှတ်တမ်းဖတ်၊ စစ်ဆေးစာရင်းပြီးစီးမှုကြည့်",
    ],
    day: [
      [
        "Check [[Awaiting your approval]] on the dashboard: meeting notes to read, overdue meetings, DA reviews and reports.",
        "Dashboard ရှိ [[Awaiting your approval]] ကိုကြည့်ပါ — ဖတ်ရန် တွေ့ဆုံမှုမှတ်တမ်း၊ ရက်လွန်တွေ့ဆုံပွဲ၊ DA စစ်ဆေးရန် နှင့် အစီရင်ခံစာများ။",
      ],
      [
        "Approve “Completed — waiting for HI” reports in [[Progress reports]].",
        "[[Progress reports]] တွင် “Completed — waiting for HI” အစီရင်ခံစာများကို အတည်ပြုပါ။",
      ],
      [
        "Follow up instructors whose checklist completion is low or whose meetings are overdue.",
        "စစ်ဆေးစာရင်း ပြီးစီးမှုနည်းသော သို့မဟုတ် တွေ့ဆုံပွဲ ရက်လွန်နေသော ဆရာများကို ဆက်သွယ်ပါ။",
      ],
    ],
    guides: [
      {
        title: ["Instructors list", "ဆရာများ စာရင်း"],
        isNew: true,
        phone: false,
        steps: [
          [
            "[[Teachers]] → [[Instructors]] lists every instructor and Head Instructor in your branch — like the Students list, without needing a staff-account (admin) login.",
            "[[Teachers]] → [[Instructors]] တွင် ဌာနခွဲရှိ ဆရာနှင့် Head Instructor အားလုံးကို ပြသည် — Students စာရင်းကဲ့သို့ ဖြစ်ပြီး admin အကောင့် မလိုပါ။",
          ],
          [
            "Each row: name and contact, join date, classes and students, star level and stage, latest evaluation, last observation, this month's checklist rate, reports not shared and overdue meetings.",
            "တစ်တန်းချင်းတွင် — အမည်နှင့် ဆက်သွယ်ရန်၊ စတင်ရက်၊ အတန်း နှင့် ကျောင်းသား၊ ကြယ်အဆင့် နှင့် အဆင့်၊ နောက်ဆုံး အကဲဖြတ်ချက်၊ နောက်ဆုံး ကြည့်ရှုစစ်ဆေးမှု၊ ယခုလ စစ်ဆေးစာရင်း ပြီးစီးမှု၊ မျှဝေရန်ကျန် အစီရင်ခံစာ နှင့် ရက်လွန် တွေ့ဆုံပွဲများ။",
          ],
          [
            "Search or filter by role and stage; [[Show]] → [[Needs follow-up]] keeps only teachers behind target, with overdue meetings, reports waiting or a checklist rate under 90%.",
            "ရှာဖွေပါ သို့မဟုတ် ရာထူး၊ အဆင့်ဖြင့် စစ်ထုတ်ပါ။ [[Show]] → [[Needs follow-up]] သည် ပစ်မှတ်မမီ၊ ရက်လွန်တွေ့ဆုံပွဲ၊ အစီရင်ခံစာကျန် သို့မဟုတ် စစ်ဆေးစာရင်း ၉၀% အောက် ဆရာများကိုသာ ပြသည်။",
          ],
          [
            "Open an instructor for their classes, the reports and meetings waiting, profile, development and lesson observations. The [[Timeline & evaluations]] tab has their month-by-month timeline, probation outcome and profile (join date, HI, star level) — this replaces the old Instructors & timeline page.",
            "ဆရာတစ်ဦးကို ဖွင့်၍ အတန်းများ၊ ကျန်ရှိ အစီရင်ခံစာနှင့် တွေ့ဆုံပွဲများ၊ ပရိုဖိုင်၊ ဖွံ့ဖြိုးမှု နှင့် ကြည့်ရှုစစ်ဆေးမှုများကို ကြည့်ပါ။ [[Timeline & evaluations]] ဖြင့် သင်တန်းကာလ အချိန်ဇယားကို ဖွင့်ပါ။",
          ],
        ],
        callout: [
          "Read only. Accounts are still created and changed by head office under Staff accounts.",
          "ဖတ်ရန်သာ ဖြစ်သည်။ အကောင့်များကို ရုံးချုပ်က Staff accounts တွင်သာ ဖန်တီး/ပြင်ဆင်သည်။",
        ],
        images: [
          {
            file: "hi-teachers.jpg",
            caption: ["Instructors list", "ဆရာများ စာရင်း"],
          },
          {
            file: "hi-teacher-detail.jpg",
            caption: ["One instructor's page", "ဆရာတစ်ဦး၏ စာမျက်နှာ"],
          },
        ],
      },
      {
        title: [
          "Send back a report or DA test",
          "အစီရင်ခံစာ / DA test ကို ပြန်ပို့ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On a completed report, press [[Send back]] and write what to correct; the author is notified and the report becomes a draft again.",
            "ပြီးဆုံးသော အစီရင်ခံစာတွင် [[Send back]] ကိုနှိပ်ပြီး ပြင်ရမည့်အချက်ကို ရေးပါ — ရေးသူထံ အသိပေးပြီး draft အဖြစ် ပြန်ဖြစ်သွားသည်။",
          ],
          [
            "[[DA review]] lists every submitted DA test — inquiry and section DAs. Approve it, or write what to re-check and press [[Send back]].",
            "[[DA review]] တွင် တင်ပြထားသော DA test အားလုံး (inquiry နှင့် section) ကို ပြသည်။ အတည်ပြုပါ၊ သို့မဟုတ် ပြန်စစ်ရမည့်အချက်ရေးပြီး [[Send back]] ကိုနှိပ်ပါ။",
          ],
          [
            "Parents only see a DA result after you approve it.",
            "HI အတည်ပြုပြီးမှသာ မိဘများ DA ရလဒ်ကို မြင်ရသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-da-review.jpg",
            caption: [
              "DA review: section and inquiry DA tests",
              "DA review — section နှင့် inquiry DA test များ",
            ],
          },
          {
            file: "flow-sent-back.jpg",
            caption: [
              "A report sent back, with what to correct",
              "ပြင်ရမည့်အချက်ပါ ပြန်ပို့ထားသော အစီရင်ခံစာ",
            ],
          },
        ],
      },
      {
        title: ["New student's first class", "ကျောင်းသားသစ်၏ ပထမဆုံးအတန်း"],
        isNew: true,
        phone: false,
        steps: [
          [
            "On [[Finish session]], a new student's tile says [[First class]] when the DA test or the School Visit is still missing. Teach the class as normal — the RM team follows it up.",
            "[[Finish session]] တွင် DA test သို့မဟုတ် School Visit မပြီးသေးသော ကျောင်းသားသစ်၏ ကတ်တွင် [[First class]] ဟု ပြသည်။ ပုံမှန်အတိုင်း သင်ကြားပါ — RM အဖွဲ့က ဆက်လိုက်ပါမည်။",
          ],
          [
            "The student's page shows [[Before the first class]]; if the DA test is missing, press [[Take DA test]] there.",
            "ကျောင်းသား၏ စာမျက်နှာတွင် [[Before the first class]] ကို ပြသည်။ DA test မပြီးသေးလျှင် ထိုနေရာမှ [[Take DA test]] ကိုနှိပ်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-before-first-class.jpg",
            caption: [
              "Before the first class, on the student page",
              "ကျောင်းသားစာမျက်နှာရှိ ပထမအတန်းမတိုင်မီ စစ်ဆေးချက်",
            ],
          },
        ],
      },
      {
        title: ["Using the system on your phone", "ဖုန်းဖြင့် အသုံးပြုခြင်း"],
        isNew: true,
        phone: true,
        steps: [
          [
            "On a phone, the bar at the bottom takes you to [[Home]], [[Attendance]], [[Students]] and [[Alerts]] in one tap. [[Menu]] opens every other page.",
            "ဖုန်းတွင် အောက်ခြေရှိ ဘားမှ [[Home]]၊ [[Attendance]]၊ [[Students]] နှင့် [[Alerts]] သို့ တစ်ချက်နှိပ်ရုံဖြင့် သွားနိုင်သည်။ အခြားစာမျက်နှာအားလုံးကို [[Menu]] မှ ဖွင့်ပါ။",
          ],
          [
            "Home shows [[Today's classes]] first — press [[Finish session]] there straight after class.",
            "Home တွင် [[Today's classes]] ကို ဦးစွာပြသည် — အတန်းပြီးသည်နှင့် ထိုနေရာမှ [[Finish session]] ကို နှိပ်ပါ။",
          ],
          [
            "Lists (students, reports, DA tests) show one card per child — scroll down; there is nothing hidden to the side.",
            "စာရင်းများ (ကျောင်းသား၊ အစီရင်ခံစာ၊ DA test) တွင် ကလေးတစ်ဦးလျှင် ကတ်တစ်ခုစီ ပြသည် — အောက်သို့ ဆွဲကြည့်ပါ၊ ဘေးဘက်တွင် ဝှက်ထားသည် မရှိပါ။",
          ],
          [
            "On a form page, [[Back]] is at the top and the Save button stays at the bottom of the screen.",
            "ဖောင်စာမျက်နှာတွင် [[Back]] သည် အပေါ်တွင်ရှိပြီး Save ခလုတ်သည် မျက်နှာပြင်အောက်ခြေတွင် အမြဲရှိသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "phone-dashboard.jpg",
            caption: [
              "Dashboard and tab bar on a phone",
              "ဖုန်းပေါ်ရှိ Dashboard နှင့် tab bar",
            ],
          },
        ],
      },
      {
        title: ["Branch dashboard", "ဌာနခွဲ ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Four numbers on top: [[Needs your action]], [[Attendance gaps today]], [[Overdue parent meetings]] and [[Star evaluations open]].",
            "အပေါ်တွင် ကိန်းဂဏန်း လေးခု — [[Needs your action]]၊ [[Attendance gaps today]]၊ [[Overdue parent meetings]] နှင့် [[Star evaluations open]]။",
          ],
          [
            "Below, one list at a time in tabs: [[Classes]] (today's classes; [[Whole week]] shows all), [[Needs your action]] (approvals, DA tests and meeting notes, most urgent first), [[Teaching team]] (development and daily checklist completion) and [[Overdue meetings]]. The dashboard remembers the tab you last opened.",
            "အောက်တွင် tab များဖြင့် တစ်ကြိမ်လျှင် စာရင်းတစ်ခု — [[Classes]] (ယနေ့အတန်းများ၊ [[Whole week]] ဖြင့် အားလုံး)၊ [[Needs your action]] (အတည်ပြုရန်၊ DA test နှင့် တွေ့ဆုံမှုမှတ်တမ်းများ — အရေးအကြီးဆုံး အရင်)၊ [[Teaching team]] (ဖွံ့ဖြိုးမှု နှင့် နေ့စဉ်စစ်ဆေးစာရင်း ပြီးစီးမှု) နှင့် [[Overdue meetings]]။ နောက်ဆုံးဖွင့်ခဲ့သော tab ကို မှတ်ထားသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "hi-dashboard.jpg",
            caption: ["HI dashboard with tabs", "Tab များပါ HI ပင်မစာမျက်နှာ"],
          },
        ],
      },
      {
        title: [
          "Approve progress reports",
          "တိုးတက်မှုအစီရင်ခံစာ အတည်ပြုခြင်း",
        ],
        isNew: false,
        phone: false,
        steps: [
          [
            "Open [[Progress reports]] and a student. Reports from Finish session arrive as “Completed — waiting for HI”.",
            "[[Progress reports]] နှင့် ကလေးတစ်ဦးကို ဖွင့်ပါ။ Finish session မှ အစီရင်ခံစာများသည် “Completed — waiting for HI” အဖြစ် ရောက်လာသည်။",
          ],
          [
            "Read the ratings and comment, then press [[Approve]]. The instructor is notified.",
            "အဆင့်များနှင့် မှတ်ချက်ကိုဖတ်ပြီး [[Approve]] ကိုနှိပ်ပါ။ ဆရာထံ အသိပေးချက် ရောက်မည်။",
          ],
          [
            "If you teach a class yourself, you write its reports and meeting notes like an instructor. Your own reports go to the Center Manager for approval (set in Settings), and your meeting notes go to the CM, RM and any other HI — you can't approve your own.",
            "သင်ကိုယ်တိုင် အတန်းသင်ပါက ထိုအတန်း၏ အစီရင်ခံစာနှင့် မိဘတွေ့ဆုံမှတ်တမ်းကို ဆရာကဲ့သို့ ရေးပါ။ သင့်အစီရင်ခံစာကို Center Manager ထံ အတည်ပြုရန် ပို့မည် (Settings တွင် သတ်မှတ်)၊ မှတ်တမ်းကို CM၊ RM နှင့် အခြား HI ထံ ပို့မည် — ကိုယ့်အစီရင်ခံစာကို ကိုယ်တိုင် အတည်ပြု၍ မရပါ။",
          ],
          [
            "The right column shows the student's [[Parent meetings]] and [[Daily checklists]]; open a session to see every answer.",
            "ညာဘက်တွင် ကလေး၏ [[Parent meetings]] နှင့် [[Daily checklists]] ကို ပြသည်၊ အကြိမ်တစ်ခုကို ဖွင့်၍ အဖြေအားလုံးကို ကြည့်နိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "hi-reportdetail.jpg",
            caption: [
              "A student's reports, meetings and checklists",
              "ကလေးတစ်ဦး၏ အစီရင်ခံစာ၊ တွေ့ဆုံပွဲ နှင့် စစ်ဆေးစာရင်း",
            ],
          },
        ],
      },
      {
        title: ["Read a meeting note", "တွေ့ဆုံမှုမှတ်တမ်း ဖတ်ခြင်း"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Open it from the notification or [[Parent meetings]]. Opening it marks it read for you.",
            "အသိပေးချက် သို့မဟုတ် [[Parent meetings]] မှ ဖွင့်ပါ။ ဖွင့်လိုက်သည်နှင့် ဖတ်ပြီးဟု မှတ်သားမည်။",
          ],
          [
            "[[Shared with]] shows who has read it. As HI you can edit a shared note; every edit is kept in [[Edit history]].",
            "[[Shared with]] တွင် ဖတ်ပြီးသူများကို ပြသည်။ HI အနေဖြင့် မျှဝေပြီး မှတ်တမ်းကို ပြင်နိုင်ပြီး ပြင်ဆင်မှုတိုင်းကို [[Edit history]] တွင် သိမ်းထားသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "hi-note.jpg",
            caption: [
              "Meeting note with read receipts",
              "ဖတ်ပြီးကြောင်းပြသော တွေ့ဆုံမှုမှတ်တမ်း",
            ],
          },
        ],
      },
      {
        title: [
          "Finish a session for an instructor",
          "ဆရာကိုယ်စား Finish session လုပ်ခြင်း",
        ],
        isNew: false,
        phone: false,
        steps: [
          [
            "HI can open [[Finish session]] for any class in the branch and submit it, exactly as the instructor would.",
            "HI သည် ဌာနခွဲရှိ မည်သည့်အတန်းအတွက်မဆို [[Finish session]] ကိုဖွင့်၍ ဆရာကဲ့သို့ပင် တင်သွင်းနိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "hi-reports.jpg",
            caption: ["Progress reports board", "တိုးတက်မှုအစီရင်ခံစာ ဘုတ်"],
          },
        ],
      },
      {
        title: ["DA tests", "DA စစ်ဆေးမှုများ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Review every submitted DA test — online inquiry DAs and instructors' section DAs — in [[DA review]]. You are notified when one is submitted; approve it or [[Send back]] with comments.",
            "တင်ပြထားသော DA test အားလုံး (အွန်လိုင်း inquiry DA နှင့် ဆရာများ၏ section DA) ကို [[DA review]] တွင် စစ်ဆေးပါ။ တင်ပြသည်နှင့် အသိပေးချက် ရမည် — အတည်ပြုပါ သို့မဟုတ် မှတ်ချက်ဖြင့် [[Send back]] ကိုနှိပ်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "hi-da.jpg",
            caption: ["DA test", "DA စစ်ဆေးမှု"],
          },
        ],
      },
    ],
  },
  {
    id: "cm",
    set: "BRANCH_MANAGEMENT",
    scope: "OWN_BRANCH",
    demo: "u8@shichida.demo",
    name: ["Center Manager (CM)", "စင်တာမန်နေဂျာ (CM)"],
    short: [
      "Runs the branch: leave, fees, students, branch roll-ups",
      "ဌာနခွဲ စီမံ — ခွင့်၊ သင်တန်းကြေး၊ ကျောင်းသား၊ အနှစ်ချုပ်များ",
    ],
    day: [
      [
        "Check today's classes and attendance gaps on the dashboard.",
        "Dashboard တွင် ယနေ့အတန်းများ နှင့် မှတ်ရန်ကျန်သော တက်ရောက်မှုများကို ကြည့်ပါ။",
      ],
      [
        "Decide leave requests and verify payments.",
        "ခွင့်တောင်းခံမှုများကို ဆုံးဖြတ်ပြီး ငွေပေးချေမှုများကို စစ်ဆေးအတည်ပြုပါ။",
      ],
      [
        "Watch the branch roll-up: overdue parent meetings and checklist completion per instructor.",
        "ဌာနခွဲ အနှစ်ချုပ် — ရက်လွန် မိဘတွေ့ဆုံပွဲ နှင့် ဆရာအလိုက် စစ်ဆေးစာရင်း ပြီးစီးမှုကို ကြည့်ပါ။",
      ],
    ],
    guides: [
      {
        title: ["Instructors list", "ဆရာများ စာရင်း"],
        isNew: true,
        phone: false,
        steps: [
          [
            "[[Teachers]] → [[Instructors]] lists every instructor and Head Instructor in your branch — like the Students list, without needing a staff-account (admin) login.",
            "[[Teachers]] → [[Instructors]] တွင် ဌာနခွဲရှိ ဆရာနှင့် Head Instructor အားလုံးကို ပြသည် — Students စာရင်းကဲ့သို့ ဖြစ်ပြီး admin အကောင့် မလိုပါ။",
          ],
          [
            "Each row: name and contact, join date, classes and students, star level and stage, latest evaluation, last observation, this month's checklist rate, reports not shared and overdue meetings.",
            "တစ်တန်းချင်းတွင် — အမည်နှင့် ဆက်သွယ်ရန်၊ စတင်ရက်၊ အတန်း နှင့် ကျောင်းသား၊ ကြယ်အဆင့် နှင့် အဆင့်၊ နောက်ဆုံး အကဲဖြတ်ချက်၊ နောက်ဆုံး ကြည့်ရှုစစ်ဆေးမှု၊ ယခုလ စစ်ဆေးစာရင်း ပြီးစီးမှု၊ မျှဝေရန်ကျန် အစီရင်ခံစာ နှင့် ရက်လွန် တွေ့ဆုံပွဲများ။",
          ],
          [
            "Search or filter by role and stage; [[Show]] → [[Needs follow-up]] keeps only teachers behind target, with overdue meetings, reports waiting or a checklist rate under 90%.",
            "ရှာဖွေပါ သို့မဟုတ် ရာထူး၊ အဆင့်ဖြင့် စစ်ထုတ်ပါ။ [[Show]] → [[Needs follow-up]] သည် ပစ်မှတ်မမီ၊ ရက်လွန်တွေ့ဆုံပွဲ၊ အစီရင်ခံစာကျန် သို့မဟုတ် စစ်ဆေးစာရင်း ၉၀% အောက် ဆရာများကိုသာ ပြသည်။",
          ],
          [
            "Open an instructor for their classes, the reports and meetings waiting, profile, development and lesson observations. The [[Timeline & evaluations]] tab has their month-by-month timeline, probation outcome and profile (join date, HI, star level) — this replaces the old Instructors & timeline page.",
            "ဆရာတစ်ဦးကို ဖွင့်၍ အတန်းများ၊ ကျန်ရှိ အစီရင်ခံစာနှင့် တွေ့ဆုံပွဲများ၊ ပရိုဖိုင်၊ ဖွံ့ဖြိုးမှု နှင့် ကြည့်ရှုစစ်ဆေးမှုများကို ကြည့်ပါ။ [[Timeline & evaluations]] ဖြင့် သင်တန်းကာလ အချိန်ဇယားကို ဖွင့်ပါ။",
          ],
        ],
        callout: [
          "Read only. Accounts are still created and changed by head office under Staff accounts.",
          "ဖတ်ရန်သာ ဖြစ်သည်။ အကောင့်များကို ရုံးချုပ်က Staff accounts တွင်သာ ဖန်တီး/ပြင်ဆင်သည်။",
        ],
        images: [
          {
            file: "hi-teachers.jpg",
            caption: ["Instructors list", "ဆရာများ စာရင်း"],
          },
          {
            file: "hi-teacher-detail.jpg",
            caption: ["One instructor's page", "ဆရာတစ်ဦး၏ စာမျက်နှာ"],
          },
        ],
      },
      {
        title: [
          "Send back a report or DA test",
          "အစီရင်ခံစာ / DA test ကို ပြန်ပို့ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On a completed report, press [[Send back]] and write what to correct; the author is notified and the report becomes a draft again.",
            "ပြီးဆုံးသော အစီရင်ခံစာတွင် [[Send back]] ကိုနှိပ်ပြီး ပြင်ရမည့်အချက်ကို ရေးပါ — ရေးသူထံ အသိပေးပြီး draft အဖြစ် ပြန်ဖြစ်သွားသည်။",
          ],
          [
            "[[DA review]] lists every submitted DA test — inquiry and section DAs. Approve it, or write what to re-check and press [[Send back]].",
            "[[DA review]] တွင် တင်ပြထားသော DA test အားလုံး (inquiry နှင့် section) ကို ပြသည်။ အတည်ပြုပါ၊ သို့မဟုတ် ပြန်စစ်ရမည့်အချက်ရေးပြီး [[Send back]] ကိုနှိပ်ပါ။",
          ],
          [
            "Parents only see a DA result after you approve it.",
            "HI အတည်ပြုပြီးမှသာ မိဘများ DA ရလဒ်ကို မြင်ရသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-sent-back.jpg",
            caption: [
              "A report sent back, with what to correct",
              "ပြင်ရမည့်အချက်ပါ ပြန်ပို့ထားသော အစီရင်ခံစာ",
            ],
          },
        ],
      },
      {
        title: ["Renewal and the next package", "Renewal နှင့် နောက် package"],
        isNew: true,
        phone: false,
        steps: [
          [
            "When the family continues, record the next package's course fee. Once it is verified and the last session is held, the next package starts by itself the next morning — same class, session 1.",
            "မိသားစု ဆက်တက်မည်ဆိုလျှင် နောက် package ၏ ကြေးငွေကို မှတ်တမ်းတင်ပါ။ အတည်ပြုပြီး နောက်ဆုံးအကြိမ် ပြီးသည်နှင့် နောက်တစ်နေ့နံနက် နောက် package အလိုအလျောက် စတင်သည် — အတန်းတူ၊ session 1။",
          ],
          [
            "A 'not continuing' notice given less than 14 days before the end is flagged as late and the Center Manager is told.",
            "ပြီးဆုံးရက်မတိုင်မီ ၁၄ ရက်အောက်တွင် ဆက်မတက်ကြောင်း အကြောင်းကြားလျှင် နောက်ကျသည်ဟု ပြပြီး Center Manager ထံ အသိပေးသည်။",
          ],
          [
            "Each morning you are reminded of trials tomorrow (send the parent the reminder) and of trial requests past the 24-hour deadline.",
            "နံနက်တိုင်း မနက်ဖြန် trial များ (မိဘထံ သတိပေးချက်ပို့ရန်) နှင့် ၂၄ နာရီ ကျော်နေသော trial တောင်းဆိုမှုများကို သတိပေးသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cs-renewal.jpg",
            caption: ["Renewal board", "Renewal ဘုတ်"],
          },
        ],
      },
      {
        title: ["Retention by teacher", "ဆရာအလိုက် ကျောင်းသားထိန်းသိမ်းမှု"],
        isNew: true,
        phone: false,
        steps: [
          [
            "[[Renewal]] → **Retention by teacher** shows, for the month and branch you pick, each teacher's students at the start, new students, students who left and students at the end. Start + New − Left = End.",
            "[[Renewal]] → **Retention by teacher** တွင် ရွေးထားသောလ နှင့် ဌာနခွဲအတွက် ဆရာတစ်ဦးချင်း၏ လဆန်းကျောင်းသား၊ ကျောင်းသားသစ်၊ ထွက်သွားသူ နှင့် လကုန်ကျောင်းသား အရေအတွက်ကို ပြသည်။ Start + New − Left = End။",
          ],
          [
            "Retention % = students at the end ÷ (start + new). The Total row is worked out from the totals. A small chart shows each teacher's last 6 months.",
            "Retention % = လကုန်ကျောင်းသား ÷ (လဆန်း + အသစ်)။ Total အတန်းကို စုစုပေါင်းများမှ တွက်သည်။ ဆရာတစ်ဦးချင်း၏ နောက်ဆုံး ၆ လကို ဇယားငယ်ဖြင့် ပြသည်။",
          ],
          [
            "On hold within the package's allowance still counts as active; past the allowance, or after the package expires, the child counts as Left. A child who moves teacher stays with the old teacher for that month and moves to the new teacher the next month (set in [[Business rules]]).",
            "Package ၏ ခွင့်ပြုရက်အတွင်း On hold ဖြစ်နေသူကို ဆက်တက်နေသူအဖြစ် ရေတွက်သည်။ ခွင့်ပြုရက်ကျော်သွားလျှင် သို့မဟုတ် package သက်တမ်းကုန်လျှင် Left အဖြစ် ရေတွက်သည်။ ဆရာပြောင်းသော ကလေးကို ထိုလအတွက် ဆရာဟောင်းအောက်တွင်ထားပြီး နောက်လမှစ၍ ဆရာသစ်အောက်သို့ ရွှေ့သည် ([[Business rules]] တွင် သတ်မှတ်သည်)။",
          ],
          [
            "Press a teacher to see their students: class, package, status, classes used and left, remaining credit, Valid until, leaves used and the **Payment ending soon** badge. Use Export for Excel.",
            "ဆရာကိုနှိပ်၍ ကျောင်းသားများကိုကြည့်ပါ — အတန်း၊ package၊ အခြေအနေ၊ တက်ပြီး/ကျန်အတန်း၊ ကျန်ငွေ၊ Valid until၊ ယူပြီးခွင့် နှင့် **Payment ending soon** အမှတ်အသား။ Excel အတွက် Export ကိုနှိပ်ပါ။",
          ],
          [
            "Management, Admin and Center Managers see every teacher; an RM or Head Instructor sees their branch; an instructor sees only their own row.",
            "Management၊ Admin နှင့် Center Manager တို့သည် ဆရာအားလုံးကိုမြင်သည်။ RM သို့မဟုတ် Head Instructor သည် မိမိဌာနခွဲကိုမြင်သည်။ ဆရာသည် မိမိအတန်းတစ်ကြောင်းကိုသာ မြင်သည်။",
          ],
          [
            "While a month is in progress, Students at end means active today. A package that finishes counts as Left if no next package starts within a month. Classes left includes a leave's make-up class after the package. For a past month, classes, credit and leaves are today's figures.",
            "လမကုန်သေးမီ Students at end သည် ယနေ့ တက်နေသူများဖြစ်သည်။ Package ပြီးဆုံးပြီး တစ်လအတွင်း နောက် package မစလျှင် Left အဖြစ် ရေတွက်သည်။ Classes left တွင် ခွင့်ယူ၍ package နောက်ပိုင်းရမည့် make-up အတန်းလည်း ပါဝင်သည်။ ပြီးခဲ့သောလများအတွက် အတန်း၊ ငွေ နှင့် ခွင့် ကိန်းဂဏန်းများသည် ယနေ့ အခြေအနေဖြစ်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cm-retention.jpg",
            caption: [
              "Retention by teacher, with one teacher's students open",
              "ဆရာအလိုက် ထိန်းသိမ်းမှု — ဆရာတစ်ဦး၏ ကျောင်းသားများကို ဖွင့်ထားသည်",
            ],
          },
        ],
      },
      {
        title: ["Registration paths", "စာရင်းသွင်းနည်းလမ်းများ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "A trial class, a DA test and a School Visit are all optional before registering — a family can also [[Register]] straight away.",
            "စာရင်းမသွင်းမီ Trial class၊ DA test နှင့် School Visit အားလုံးသည် မဖြစ်မနေ မဟုတ်ပါ — မိသားစုတစ်စုသည် [[Register]] ကို တိုက်ရိုက်လည်း လုပ်နိုင်သည်။",
          ],
          [
            "Every new student must still do a DA test and a School Visit before the first class. One done during the inquiry counts and is not repeated.",
            "ကျောင်းသားသစ်တိုင်း ပထမဆုံးအတန်းမတိုင်မီ DA test နှင့် School Visit ကို ပြီးရပါမည်။ Inquiry အဆင့်တွင် ပြီးထားလျှင် ထပ်မလုပ်ရပါ။",
          ],
          [
            "Free registration: choose Waive, FOC or Waived (sibling) as the treatment. The amount is MMK 0 and there are no payment details. Waive and FOC need a reason; Waived (sibling) needs the brother or sister already at Shichida (found by the parent's phone number). No approval is needed. Fees → Registration fees shows the reason or sibling and who waived it.",
            "အခမဲ့ စာရင်းသွင်းခြင်း — Treatment တွင် Waive၊ FOC သို့မဟုတ် Waived (sibling) ကို ရွေးပါ။ ပမာဏသည် MMK 0 ဖြစ်ပြီး ငွေပေးချေမှု အသေးစိတ် မလိုပါ။ Waive နှင့် FOC တွင် အကြောင်းပြချက် ထည့်ရပါမည်၊ Waived (sibling) တွင် Shichida တွင် တက်ရောက်နေသော မောင်နှမကို ရွေးရပါမည် (မိဘ၏ ဖုန်းနံပါတ်ဖြင့် ရှာသည်)။ ခွင့်ပြုချက် မလိုပါ။ Fees → Registration fees တွင် အကြောင်းပြချက် သို့မဟုတ် မောင်နှမ နှင့် waive လုပ်သူကို ပြသည်။",
          ],
          [
            "After registration: if a class has a free seat, press [[Enrol or add to waiting list]]; if not, the Enrol page adds the child to the waiting list.",
            "စာရင်းသွင်းပြီးနောက် — နေရာလွတ်ရှိသော အတန်းရှိလျှင် [[Enrol or add to waiting list]] ကိုနှိပ်ပါ၊ မရှိလျှင် Enrol စာမျက်နှာမှ waiting list သို့ ထည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: [
              "Inquiry page: visit, register or enrol on the spot",
              "Inquiry စာမျက်နှာ — visit၊ register သို့မဟုတ် enrol ချက်ချင်းလုပ်ခြင်း",
            ],
          },
        ],
      },
      {
        title: [
          "School Visit and the check before the first class",
          "School Visit နှင့် ပထမအတန်းမတိုင်မီ စစ်ဆေးခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On the inquiry's [[School visit]] card, book the date and time, then press [[Mark visit done]] when the family has come.",
            "Inquiry ရှိ [[School visit]] ကတ်တွင် ရက်နှင့်အချိန် သတ်မှတ်ပြီး မိသားစုရောက်လာသောအခါ [[Mark visit done]] ကိုနှိပ်ပါ။",
          ],
          [
            "A family on a visit can register and enrol on the spot: [[Next, on the spot]] offers Register (CS records the fee), then Enrol.",
            "လာရောက်လည်ပတ်နေသော မိသားစုကို ချက်ချင်း စာရင်းသွင်းနိုင်သည် — [[Next, on the spot]] မှ Register (CS က ကြေးငွေမှတ်တမ်းတင်) ပြီး Enrol ကို နှိပ်ပါ။",
          ],
          [
            "[[Enrollment]] → [[Before the first class]] lists every new student still missing the DA test or the School Visit, soonest start first. Follow these up — the class can still go ahead.",
            "[[Enrollment]] → [[Before the first class]] တွင် DA test သို့မဟုတ် School Visit မပြီးသေးသော ကျောင်းသားသစ်များကို အစောဆုံးစမည့်သူမှ စ၍ ပြသည်။ ဆက်လက်လိုက်ပါ — အတန်းကိုမူ ဆက်တက်နိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-prestart-board.jpg",
            caption: [
              "Before the first class, on Enrollment",
              "Enrollment ရှိ ပထမအတန်းမတိုင်မီ စာရင်း",
            ],
          },
        ],
      },
      {
        title: [
          "Send the Enrollment Form to the parent",
          "စာရင်းသွင်းလွှာကို မိဘထံ ပေးပို့ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Open the inquiry and find [[Enrollment Form (parent)]]. Press [[Create link]], then [[Copy message]] and send it by Viber — the message is in English and Myanmar.",
            "စုံစမ်းမှုကိုဖွင့်ပြီး [[Enrollment Form (parent)]] တွင် [[Create link]] ကိုနှိပ်ပါ။ [[Copy message]] ဖြင့် ကူးပြီး Viber မှ ပို့ပါ — စာသားသည် အင်္ဂလိပ်/မြန်မာ နှစ်ဘာသာ ဖြစ်သည်။",
          ],
          [
            "The parent fills in the child and family details, reads the Terms & Conditions and accepts them with the pledge. The link works for 14 days.",
            "မိဘက ကလေးနှင့် မိသားစုအချက်အလက်များ ဖြည့်ပြီး စည်းကမ်းချက်များကို ဖတ်ကာ ကတိနှင့်အတူ သဘောတူရမည်။ လင့်ခ်သည် ၁၄ ရက် အသုံးပြုနိုင်သည်။",
          ],
          [
            "The status shows Sent → Opened → Submitted. [[View answers]] shows what the parent entered; you are notified when it arrives.",
            "အခြေအနေသည် Sent → Opened → Submitted ဟု ပြမည်။ [[View answers]] တွင် မိဘဖြည့်သည်များ ကြည့်နိုင်ပြီး ရောက်လာလျှင် အကြောင်းကြားချက် ရမည်။",
          ],
          [
            "When you press [[Enrol]], the parent's answers are filled in for you — check them, choose the package and class, and save. Then the new-student interview opens straight away.",
            "[[Enrol]] ကိုနှိပ်လျှင် မိဘ၏ အဖြေများ အလိုအလျောက် ဖြည့်ပြီးသားဖြစ်မည် — စစ်ဆေးပြီး ပက်ကေ့ဂျ်နှင့် အတန်းရွေးကာ သိမ်းပါ။ ထို့နောက် ကျောင်းသားသစ် အင်တာဗျူးပုံစံ ချက်ချင်းပွင့်လာမည်။",
          ],
          [
            "The registration fee must be paid at least 7 days (the setting) before the first session. If it was paid later, the Enrol page says when it was paid and the earliest first session you can choose — pick that date or [[Reserve seat, start later]].",
            "မှတ်ပုံတင်ကြေးကို ပထမအတန်း မတိုင်မီ အနည်းဆုံး ၇ ရက် (setting) ကြိုပေးရမည်။ နောက်ကျပေးထားလျှင် Enrol စာမျက်နှာတွင် ပေးသည့်နေ့နှင့် ရွေးနိုင်သော အစောဆုံး ပထမအတန်းနေ့ကို ပြသည် — ထိုနေ့ကို ရွေးပါ သို့မဟုတ် [[Reserve seat, start later]] ကို ရွေးပါ။",
          ],
        ],
        callout: [
          "[[Send a new link]] replaces the old one; [[Revoke]] stops a link working.",
          "[[Send a new link]] သည် လင့်ခ်ဟောင်းကို အစားထိုးသည်။ [[Revoke]] သည် လင့်ခ်ကို ပိတ်သည်။",
        ],
        images: [
          {
            file: "flow-enrollment-form.jpg",
            caption: [
              "Enrollment Form link on the inquiry",
              "Inquiry ရှိ Enrollment Form လင့်ခ်",
            ],
          },
        ],
      },
      {
        title: [
          "Royal Club special placement",
          "Royal Club အထူးနေရာချထားခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Some families join a club level for a special consideration (e.g. a celebrity's children) rather than by points and months.",
            "မိသားစုအချို့ကို အမှတ်နှင့် လအရေအတွက်ဖြင့်မဟုတ်ဘဲ အထူးအခြေအနေ (ဥပမာ နာမည်ကျော်သူ၏ကလေးများ) ဖြင့် club အဆင့်သို့ ထည့်သွင်းနိုင်သည်။",
          ],
          [
            "At enrolment: on the Enrol page choose [[Royal Club special placement]] (Gold, Platinum, Diamond or VIP) and write the reason.",
            "စာရင်းသွင်းချိန်တွင် — Enrol စာမျက်နှာရှိ [[Royal Club special placement]] (Gold, Platinum, Diamond သို့မဟုတ် VIP) ကိုရွေးပြီး အကြောင်းပြချက် ရေးပါ။",
          ],
          [
            "Later: on [[Club book]] press [[Edit]] on the family, choose the [[Club level]] and give the reason. Choose [[Earned (points and months)]] to remove the placement.",
            "နောက်ပိုင်းတွင် — [[Club book]] တွင် မိသားစု၏ [[Edit]] ကိုနှိပ်ပြီး [[Club level]] ကိုရွေးကာ အကြောင်းပြချက် ပေးပါ။ ဖယ်ရှားရန် [[Earned (points and months)]] ကို ရွေးပါ။",
          ],
        ],
        callout: [
          "Only the RM and management can place a family; the reason is shown on the Club book and kept in the audit log.",
          "RM နှင့် စီမံခန့်ခွဲသူများသာ ထည့်သွင်းနိုင်သည်။ အကြောင်းပြချက်ကို Club စာရင်းတွင် ပြပြီး audit log တွင် သိမ်းထားသည်။",
        ],
        images: [
          {
            file: "flow-royal-placement.jpg",
            caption: [
              "Club level and reason",
              "Club အဆင့် နှင့် အကြောင်းပြချက်",
            ],
          },
        ],
      },
      {
        title: [
          "Filter the available classes",
          "နေရာလွတ်အတန်းများကို စစ်ထုတ်ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On [[Available Class List]] use the filters above the table: [[Seats]] (free / arranged / closed), [[Day]], [[Teacher]], [[Lesson age]] and, for head office, [[Branch]].",
            "[[Available Class List]] တွင် ဇယားအပေါ်ရှိ filter များ — [[Seats]] (လွတ် / စီစဉ်ပြီး / ပြည့်)၊ [[Day]]၊ [[Teacher]]၊ [[Lesson age]] နှင့် ရုံးချုပ်အတွက် [[Branch]] ကို သုံးပါ။",
          ],
          [
            "Search finds a teacher, student, contact or lesson. [[Clear filters]] shows everything again; the filters stay in the page link, so you can share a filtered list.",
            "ရှာဖွေရေးတွင် ဆရာ၊ ကျောင်းသား၊ ဖုန်း သို့မဟုတ် သင်ခန်းစာကို ရှာနိုင်သည်။ [[Clear filters]] ဖြင့် အားလုံးပြန်ပြမည်။ filter များသည် လင့်ခ်တွင် ပါသဖြင့် မျှဝေနိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-available-classes.jpg",
            caption: [
              "Available classes with filters",
              "စစ်ထုတ်ချက်များပါ Available classes",
            ],
          },
        ],
      },
      {
        title: ["Branch dashboard", "ဌာနခွဲ ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Tiles for attendance gaps, leave, trial requests and [[Overdue parent meetings]].",
            "တက်ရောက်မှုလိုအပ်ချက်၊ ခွင့်၊ စမ်းသပ်အတန်း နှင့် [[Overdue parent meetings]] အကွက်များ။",
          ],
          [
            "[[Daily checklist completion]] per instructor for the month.",
            "လအလိုက် ဆရာတစ်ဦးချင်း၏ [[Daily checklist completion]]။",
          ],
          [
            "Shared meeting notes reach you as notifications; you can read them, not edit them.",
            "မျှဝေထားသော တွေ့ဆုံမှုမှတ်တမ်းများ အသိပေးချက်အဖြစ် ရောက်လာမည်၊ ဖတ်နိုင်သော်လည်း ပြင်၍မရပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cm-dashboard.jpg",
            caption: [
              "Center Manager dashboard",
              "စင်တာမန်နေဂျာ ပင်မစာမျက်နှာ",
            ],
          },
        ],
      },
      {
        title: ["Leave requests", "ခွင့်တောင်းခံမှုများ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Leave needs no approval: 3-month package 1, 6-month 2, 1-year 4, taken any time in the package and told at least 2 hours before class (staff can still enter it before that day's attendance). The child is off that day's roster and gets a make-up class after the package ends, in the same class — it can't be moved. Past the allowance, or with no leave, the class is Absent and deducted from the classes left.",
            "ခွင့်အတွက် အတည်ပြုချက် မလိုပါ — ၃ လ Package ၁ ကြိမ်၊ ၆ လ ၂ ကြိမ်၊ ၁ နှစ် ၄ ကြိမ်၊ Package အတွင်း မည်သည့်အချိန်မဆို ယူနိုင်ပြီး အတန်းမစမီ အနည်းဆုံး ၂ နာရီ ကြိုတင်အကြောင်းကြားရမည် (ဝန်ထမ်းများသည် ထိုနေ့ attendance မယူမီ ထည့်နိုင်သည်)။ ထိုနေ့ စာရင်းတွင် ကလေးမပါဘဲ Package ပြီးဆုံးပြီးနောက် အတန်းတူတွင် အစားထိုးတန်း ရသည် — ရွှေ့ခွင့်မရှိ။ ခွင့်ကျော်လွန်ပါက သို့မဟုတ် ခွင့်မတိုင်ပါက Absent ဖြစ်ပြီး ကျန်အတန်းများမှ နုတ်သည်။",
          ],
          [
            "Customer Service approves or rejects On hold (and any leave type set to need approval). Special / Emergency cases (Medical, Emergency, Other — with a description and optional evidence) are entered by CS or Admin on the Leave or On hold form and decided by the roles the Admin picks in [[Settings]] → [[Business rules]] (CEO, CO and Admin by default — never CS); approved, they don't count toward the limits. Center-caused On hold is ticked on the form and isn't counted either.",
            "On hold (နှင့် အတည်ပြုချက်လိုသော ခွင့်အမျိုးအစား) ကို Customer Service က အတည်ပြု/ငြင်းပယ်သည်။ အထူး / အရေးပေါ် ကိစ္စများ (ဆေးဘက်၊ အရေးပေါ်၊ အခြား — ဖော်ပြချက်နှင့် အထောက်အထား) ကို CS သို့မဟုတ် Admin က Leave / On hold form တွင် တင်ပြပြီး Admin က [[Settings]] → [[Business rules]] တွင် ရွေးထားသော ရာထူးများ (မူလ CEO၊ CO နှင့် Admin — CS ဘယ်တော့မှ မပါ) က ဆုံးဖြတ်သည်။ အတည်ပြုပါက ကန့်သတ်ချက်တွင် မတွက်ပါ။ ကျောင်းကြောင့်ဖြစ်သော On hold ကို form တွင် အမှန်ခြစ်ပြီး ထည့်မတွက်ပါ။",
          ],
          [
            "Every package has a Valid until date (start + package months + its On hold allowance — Settings): the same date however much On hold is used, moved out only by center-caused closures. It shows on the student page, the Renewal board and the parent's Leave page; CS and the parent are reminded 14 days before, and classes left after it are forfeited.",
            "Package တိုင်းတွင် Valid until ရက် ရှိသည် (စတင်ရက် + Package လ + On hold ခွင့်ပြုရက် — Settings)။ On hold မည်မျှယူသည်ဖြစ်စေ ရက်မပြောင်းပါ — ကျောင်းကြောင့် ပိတ်ရက်များကြောင့်သာ ရွှေ့သည်။ ကျောင်းသားစာမျက်နှာ၊ Renewal board နှင့် မိဘ၏ Leave စာမျက်နှာတွင် ပြသည်။ ၁၄ ရက်ကြိုတင်၍ CS နှင့် မိဘကို အသိပေးပြီး ထိုရက်နောက် ကျန်အတန်းများ ဆုံးရှုံးသည်။",
          ],
          [
            "A make-up must be in a class of the child's age group with a free seat — the system checks both when you save.",
            "အစားထိုးသင်ခန်းသည် ကလေး၏ အသက်အုပ်စုနှင့် ကိုက်ညီပြီး နေရာလွတ်ရှိသော အတန်း ဖြစ်ရမည် — သိမ်းသည့်အခါ စနစ်က နှစ်ခုလုံးကို စစ်ဆေးသည်။",
          ],
          [
            "After On hold of 4 weeks or more, the child's DA test is due again on return.",
            "၄ ပတ် သို့မဟုတ် ထို့ထက်ကြာသော On hold ပြီးနောက် ပြန်လာသည့်အခါ ကလေး၏ DA test ကို ထပ်မံ စစ်ဆေးရမည်။",
          ],
          [
            "**On hold** runs from a start date to a last day. Each package has a total allowance — 3-month package 30 days, 6-month 60, 1-year 90 (Admin can change them in Settings). The form shows the days used and left; days past the allowance are deducted from the paid classes left — on those class days the child is recorded as Long on hold when attendance is taken.",
            "**On hold** ကို စတင်ရက်မှ နောက်ဆုံးရက်အထိ ယူသည်။ Package တစ်ခုစီတွင် စုစုပေါင်းရက် ရှိသည် — ၃ လ Package ရက် ၃၀၊ ၆ လ ရက် ၆၀၊ ၁ နှစ် ရက် ၉၀ (Admin က Settings တွင် ပြင်နိုင်သည်)။ ဖောင်တွင် သုံးပြီးရက်နှင့် ကျန်ရက်ကို ပြသည်။ ကျော်သောရက်များကို ကျန်ရှိသော ပေးချေပြီးအတန်းများမှ နုတ်သည် — ထိုအတန်းရက်များတွင် attendance ယူသည့်အခါ ကလေးကို Long on hold အဖြစ် မှတ်သည်။",
          ],
          [
            "The class waits one month; once a full month has passed and the child hasn't returned, release the seat for another child. The same seat isn't guaranteed — a child coming back after more than a month tells CS in advance and joins a suitable class CS arranges.",
            "အတန်းတွင် တစ်လအထိ စောင့်ပေးသည်။ တစ်လပြည့်ပြီး ကလေးပြန်မလာသေးပါက နေရာကို အခြားကလေးအတွက် ပေးနိုင်သည်။ နေရာတူကို အာမမခံပါ — တစ်လထက်ပိုကြာပြီးမှ ပြန်တက်မည်ဆိုပါက CS ထံ ကြိုတင်အကြောင်းကြားပြီး CS စီစဉ်ပေးသည့် သင့်လျော်သောအတန်းတွင် ပြန်တက်ရမည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cm-leave.jpg",
            caption: ["Leave requests", "ခွင့်တောင်းခံမှုများ"],
          },
        ],
      },
      {
        title: ["Fees & payments", "သင်တန်းကြေး နှင့် ငွေပေးချေမှု"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Record payments, verify bank / mobile transfers, handle refunds.",
            "ငွေပေးချေမှု မှတ်ရန်၊ ဘဏ်/မိုဘိုင်း လွှဲငွေ စစ်ဆေးရန်၊ ပြန်အမ်းငွေ ကိုင်တွယ်ရန်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cm-fees.jpg",
            caption: ["Fees & payments", "သင်တန်းကြေး"],
          },
        ],
      },
      {
        title: ["Students", "ကျောင်းသားများ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Search the branch's students and open a full record.",
            "ဌာနခွဲရှိ ကျောင်းသားများကို ရှာဖွေပြီး မှတ်တမ်းအပြည့်အစုံ ဖွင့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cm-students.jpg",
            caption: ["Students", "ကျောင်းသားများ"],
          },
        ],
      },
    ],
  },
  {
    id: "cs",
    set: "OPERATIONS",
    scope: "OWN_BRANCH",
    demo: "u4@shichida.demo",
    name: ["Customer Service (CS)", "ဖောက်သည်ဝန်ဆောင်မှု (CS)"],
    short: [
      "Talks to parents, corrects attendance, renewals and leave",
      "မိဘများနှင့်ဆက်သွယ်၊ တက်ရောက်မှုပြင်၊ သက်တမ်းတိုးနှင့် ခွင့်",
    ],
    day: [
      [
        "Work through the dashboard queue: leave, renewals due, DA reminders, reports to share.",
        "Dashboard ရှိ ခွင့်၊ သက်တမ်းတိုးရန်၊ DA သတိပေးချက်၊ မျှဝေရန် အစီရင်ခံစာ စာရင်းအတိုင်း လုပ်ဆောင်ပါ။",
      ],
      [
        "Call or Viber parents and log every contact in [[Parent contact log]].",
        "မိဘများကို ဖုန်း/Viber ဖြင့်ဆက်သွယ်ပြီး [[Parent contact log]] တွင် မှတ်တမ်းတင်ပါ။",
      ],
      [
        "Correct attendance when needed — it updates the same record the instructor submitted.",
        "လိုအပ်ပါက တက်ရောက်မှုကို ပြင်ပါ — ဆရာ တင်သွင်းထားသော မှတ်တမ်းကိုသာ ပြင်ဆင်သည်။",
      ],
    ],
    guides: [
      {
        title: ["Renewal and the next package", "Renewal နှင့် နောက် package"],
        isNew: true,
        phone: false,
        steps: [
          [
            "When the family continues, record the next package's course fee. Once it is verified and the last session is held, the next package starts by itself the next morning — same class, session 1.",
            "မိသားစု ဆက်တက်မည်ဆိုလျှင် နောက် package ၏ ကြေးငွေကို မှတ်တမ်းတင်ပါ။ အတည်ပြုပြီး နောက်ဆုံးအကြိမ် ပြီးသည်နှင့် နောက်တစ်နေ့နံနက် နောက် package အလိုအလျောက် စတင်သည် — အတန်းတူ၊ session 1။",
          ],
          [
            "A 'not continuing' notice given less than 14 days before the end is flagged as late and the Center Manager is told.",
            "ပြီးဆုံးရက်မတိုင်မီ ၁၄ ရက်အောက်တွင် ဆက်မတက်ကြောင်း အကြောင်းကြားလျှင် နောက်ကျသည်ဟု ပြပြီး Center Manager ထံ အသိပေးသည်။",
          ],
          [
            "Each morning you are reminded of trials tomorrow (send the parent the reminder) and of trial requests past the 24-hour deadline.",
            "နံနက်တိုင်း မနက်ဖြန် trial များ (မိဘထံ သတိပေးချက်ပို့ရန်) နှင့် ၂၄ နာရီ ကျော်နေသော trial တောင်းဆိုမှုများကို သတိပေးသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cs-renewal.jpg",
            caption: ["Renewal board", "Renewal ဘုတ်"],
          },
        ],
      },
      {
        title: ["Registration paths", "စာရင်းသွင်းနည်းလမ်းများ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "A trial class, a DA test and a School Visit are all optional before registering — a family can also [[Register]] straight away.",
            "စာရင်းမသွင်းမီ Trial class၊ DA test နှင့် School Visit အားလုံးသည် မဖြစ်မနေ မဟုတ်ပါ — မိသားစုတစ်စုသည် [[Register]] ကို တိုက်ရိုက်လည်း လုပ်နိုင်သည်။",
          ],
          [
            "Every new student must still do a DA test and a School Visit before the first class. One done during the inquiry counts and is not repeated.",
            "ကျောင်းသားသစ်တိုင်း ပထမဆုံးအတန်းမတိုင်မီ DA test နှင့် School Visit ကို ပြီးရပါမည်။ Inquiry အဆင့်တွင် ပြီးထားလျှင် ထပ်မလုပ်ရပါ။",
          ],
          [
            "Free registration: choose Waive, FOC or Waived (sibling) as the treatment. The amount is MMK 0 and there are no payment details. Waive and FOC need a reason; Waived (sibling) needs the brother or sister already at Shichida (found by the parent's phone number). No approval is needed. Fees → Registration fees shows the reason or sibling and who waived it.",
            "အခမဲ့ စာရင်းသွင်းခြင်း — Treatment တွင် Waive၊ FOC သို့မဟုတ် Waived (sibling) ကို ရွေးပါ။ ပမာဏသည် MMK 0 ဖြစ်ပြီး ငွေပေးချေမှု အသေးစိတ် မလိုပါ။ Waive နှင့် FOC တွင် အကြောင်းပြချက် ထည့်ရပါမည်၊ Waived (sibling) တွင် Shichida တွင် တက်ရောက်နေသော မောင်နှမကို ရွေးရပါမည် (မိဘ၏ ဖုန်းနံပါတ်ဖြင့် ရှာသည်)။ ခွင့်ပြုချက် မလိုပါ။ Fees → Registration fees တွင် အကြောင်းပြချက် သို့မဟုတ် မောင်နှမ နှင့် waive လုပ်သူကို ပြသည်။",
          ],
          [
            "After registration: if a class has a free seat, press [[Enrol or add to waiting list]]; if not, the Enrol page adds the child to the waiting list.",
            "စာရင်းသွင်းပြီးနောက် — နေရာလွတ်ရှိသော အတန်းရှိလျှင် [[Enrol or add to waiting list]] ကိုနှိပ်ပါ၊ မရှိလျှင် Enrol စာမျက်နှာမှ waiting list သို့ ထည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: [
              "Inquiry page: visit, register or enrol on the spot",
              "Inquiry စာမျက်နှာ — visit၊ register သို့မဟုတ် enrol ချက်ချင်းလုပ်ခြင်း",
            ],
          },
        ],
      },
      {
        title: [
          "School Visit and the check before the first class",
          "School Visit နှင့် ပထမအတန်းမတိုင်မီ စစ်ဆေးခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On the inquiry's [[School visit]] card, book the date and time, then press [[Mark visit done]] when the family has come.",
            "Inquiry ရှိ [[School visit]] ကတ်တွင် ရက်နှင့်အချိန် သတ်မှတ်ပြီး မိသားစုရောက်လာသောအခါ [[Mark visit done]] ကိုနှိပ်ပါ။",
          ],
          [
            "A family on a visit can register and enrol on the spot: [[Next, on the spot]] offers Register (CS records the fee), then Enrol.",
            "လာရောက်လည်ပတ်နေသော မိသားစုကို ချက်ချင်း စာရင်းသွင်းနိုင်သည် — [[Next, on the spot]] မှ Register (CS က ကြေးငွေမှတ်တမ်းတင်) ပြီး Enrol ကို နှိပ်ပါ။",
          ],
          [
            "[[Enrollment]] → [[Before the first class]] lists every new student still missing the DA test or the School Visit, soonest start first. Follow these up — the class can still go ahead.",
            "[[Enrollment]] → [[Before the first class]] တွင် DA test သို့မဟုတ် School Visit မပြီးသေးသော ကျောင်းသားသစ်များကို အစောဆုံးစမည့်သူမှ စ၍ ပြသည်။ ဆက်လက်လိုက်ပါ — အတန်းကိုမူ ဆက်တက်နိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-before-first-class.jpg",
            caption: [
              "Before the first class, on the student page",
              "ကျောင်းသားစာမျက်နှာရှိ ပထမအတန်းမတိုင်မီ စစ်ဆေးချက်",
            ],
          },
        ],
      },
      {
        title: [
          "Confirm the school visit (after registration)",
          "ကျောင်းလာရောက်ချိန် အတည်ပြုခြင်း (စာရင်းသွင်းပြီးနောက်)",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "A [[School visit requested]] notification tells you the parent's preferred date and slot. Open the inquiry.",
            "[[School visit requested]] အကြောင်းကြားချက်တွင် မိဘလိုချင်သော ရက်နှင့်အချိန်ပါသည်။ စုံစမ်းမှုကို ဖွင့်ပါ။",
          ],
          [
            "In [[School visit]] press [[Set visit date & time]], enter the agreed date and time, and save. It is logged on the inquiry.",
            "[[School visit]] တွင် [[Set visit date & time]] ကိုနှိပ်ပြီး သဘောတူထားသော ရက်နှင့်အချိန်ကို ဖြည့်ကာ သိမ်းပါ။ စုံစမ်းမှုမှတ်တမ်းတွင် ပါသွားမည်။",
          ],
          [
            "After registration, enter the visit as well. Then, if a class has a free seat, go straight to [[Enrol]]; if not, add the child to the [[Waiting list]] from the Enrol page.",
            "စာရင်းသွင်းပြီးနောက်တွင်လည်း လာရောက်ချိန်ကို ဖြည့်ပါ။ ထို့နောက် နေရာလွတ်ရှိသော အတန်းရှိလျှင် [[Enrol]] သို့ တိုက်ရိုက်သွားပါ၊ မရှိလျှင် Enrol စာမျက်နှာမှ [[Waiting list]] သို့ ထည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: ["The School visit card", "School visit ကတ်"],
          },
        ],
      },
      {
        title: [
          "Send the Enrollment Form to the parent",
          "စာရင်းသွင်းလွှာကို မိဘထံ ပေးပို့ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Open the inquiry and find [[Enrollment Form (parent)]]. Press [[Create link]], then [[Copy message]] and send it by Viber — the message is in English and Myanmar.",
            "စုံစမ်းမှုကိုဖွင့်ပြီး [[Enrollment Form (parent)]] တွင် [[Create link]] ကိုနှိပ်ပါ။ [[Copy message]] ဖြင့် ကူးပြီး Viber မှ ပို့ပါ — စာသားသည် အင်္ဂလိပ်/မြန်မာ နှစ်ဘာသာ ဖြစ်သည်။",
          ],
          [
            "The parent fills in the child and family details, reads the Terms & Conditions and accepts them with the pledge. The link works for 14 days.",
            "မိဘက ကလေးနှင့် မိသားစုအချက်အလက်များ ဖြည့်ပြီး စည်းကမ်းချက်များကို ဖတ်ကာ ကတိနှင့်အတူ သဘောတူရမည်။ လင့်ခ်သည် ၁၄ ရက် အသုံးပြုနိုင်သည်။",
          ],
          [
            "The status shows Sent → Opened → Submitted. [[View answers]] shows what the parent entered; you are notified when it arrives.",
            "အခြေအနေသည် Sent → Opened → Submitted ဟု ပြမည်။ [[View answers]] တွင် မိဘဖြည့်သည်များ ကြည့်နိုင်ပြီး ရောက်လာလျှင် အကြောင်းကြားချက် ရမည်။",
          ],
          [
            "When you press [[Enrol]], the parent's answers are filled in for you — check them, choose the package and class, and save. Then the new-student interview opens straight away.",
            "[[Enrol]] ကိုနှိပ်လျှင် မိဘ၏ အဖြေများ အလိုအလျောက် ဖြည့်ပြီးသားဖြစ်မည် — စစ်ဆေးပြီး ပက်ကေ့ဂျ်နှင့် အတန်းရွေးကာ သိမ်းပါ။ ထို့နောက် ကျောင်းသားသစ် အင်တာဗျူးပုံစံ ချက်ချင်းပွင့်လာမည်။",
          ],
          [
            "The registration fee must be paid at least 7 days (the setting) before the first session. If it was paid later, the Enrol page says when it was paid and the earliest first session you can choose — pick that date or [[Reserve seat, start later]].",
            "မှတ်ပုံတင်ကြေးကို ပထမအတန်း မတိုင်မီ အနည်းဆုံး ၇ ရက် (setting) ကြိုပေးရမည်။ နောက်ကျပေးထားလျှင် Enrol စာမျက်နှာတွင် ပေးသည့်နေ့နှင့် ရွေးနိုင်သော အစောဆုံး ပထမအတန်းနေ့ကို ပြသည် — ထိုနေ့ကို ရွေးပါ သို့မဟုတ် [[Reserve seat, start later]] ကို ရွေးပါ။",
          ],
        ],
        callout: [
          "[[Send a new link]] replaces the old one; [[Revoke]] stops a link working.",
          "[[Send a new link]] သည် လင့်ခ်ဟောင်းကို အစားထိုးသည်။ [[Revoke]] သည် လင့်ခ်ကို ပိတ်သည်။",
        ],
        images: [
          {
            file: "flow-enrollment-form.jpg",
            caption: [
              "Enrollment Form link on the inquiry",
              "Inquiry ရှိ Enrollment Form လင့်ခ်",
            ],
          },
        ],
      },
      {
        title: [
          "Filter the available classes",
          "နေရာလွတ်အတန်းများကို စစ်ထုတ်ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On [[Available Class List]] use the filters above the table: [[Seats]] (free / arranged / closed), [[Day]], [[Teacher]], [[Lesson age]] and, for head office, [[Branch]].",
            "[[Available Class List]] တွင် ဇယားအပေါ်ရှိ filter များ — [[Seats]] (လွတ် / စီစဉ်ပြီး / ပြည့်)၊ [[Day]]၊ [[Teacher]]၊ [[Lesson age]] နှင့် ရုံးချုပ်အတွက် [[Branch]] ကို သုံးပါ။",
          ],
          [
            "Search finds a teacher, student, contact or lesson. [[Clear filters]] shows everything again; the filters stay in the page link, so you can share a filtered list.",
            "ရှာဖွေရေးတွင် ဆရာ၊ ကျောင်းသား၊ ဖုန်း သို့မဟုတ် သင်ခန်းစာကို ရှာနိုင်သည်။ [[Clear filters]] ဖြင့် အားလုံးပြန်ပြမည်။ filter များသည် လင့်ခ်တွင် ပါသဖြင့် မျှဝေနိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-available-classes.jpg",
            caption: [
              "Available classes with filters",
              "စစ်ထုတ်ချက်များပါ Available classes",
            ],
          },
        ],
      },
      {
        title: ["Operations dashboard", "လုပ်ငန်း ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "**Today's tasks** at the top lists what is waiting — leave and On hold to decide, trial requests to schedule (24 hours), fees due, Payment ending soon, parent requests and make-ups to arrange — with how many of each. Special / Emergency cases waiting for Management show in grey, for information. Press a line to open it.",
            "အပေါ်ဆုံးရှိ **Today's tasks** တွင် စောင့်နေသည်များ — ဆုံးဖြတ်ရန် ခွင့်နှင့် On hold၊ စီစဉ်ရန် make-up၊ trial တောင်းဆိုမှု၊ သက်တမ်းတိုး၊ DA test နှင့် အတန်းစောင့်နေသော ကလေးများ — ကို အရေအတွက်နှင့်တကွ ပြသည်။ တစ်ကြောင်းကို နှိပ်၍ ဖွင့်ပါ။",
          ],
          [
            "Pending leave, renewals due, DA due, today's classes and reports not yet shared.",
            "စောင့်ဆိုင်းဆဲခွင့်၊ သက်တမ်းတိုးရန်၊ DA ရက်ရောက်၊ ယနေ့အတန်း နှင့် မမျှဝေရသေးသော အစီရင်ခံစာများ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cs-dashboard.jpg",
            caption: ["CS dashboard", "CS ပင်မစာမျက်နှာ"],
          },
        ],
      },
      {
        title: ["Correct attendance", "တက်ရောက်မှု ပြင်ဆင်ခြင်း"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Open [[Attendance]] → [[Today]]. Recorded students have a [[Change]] button.",
            "[[Attendance]] → [[Today]] ကိုဖွင့်ပါ။ မှတ်ပြီးသော ကလေးများတွင် [[Change]] ခလုတ်ပါသည်။",
          ],
          [
            "Change the status, [[Came with]] or arrival and press [[Save change]]. The same record is updated and the change is logged.",
            "အခြေအနေ၊ [[Came with]] သို့မဟုတ် ရောက်ရှိချိန်ကို ပြောင်းပြီး [[Save change]] ကိုနှိပ်ပါ။ မှတ်တမ်းဟောင်းကိုသာ ပြင်ဆင်ပြီး ပြောင်းလဲမှုကို မှတ်တမ်းတင်ထားသည်။",
          ],
          [
            "For classes not finished by an instructor, [[Take attendance]] is still available.",
            "ဆရာ မပြီးဆုံးရသေးသော အတန်းများအတွက် [[Take attendance]] ကို ဆက်သုံးနိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cs-attendance.jpg",
            caption: ["Attendance — Today", "တက်ရောက်မှု — ယနေ့"],
          },
          {
            file: "cs-take-attendance.jpg",
            caption: [
              "Take attendance — Present or Absent",
              "တက်ရောက်မှုမှတ်ခြင်း — Present သို့မဟုတ် Absent",
            ],
          },
        ],
      },
      {
        title: ["Parent contact log", "မိဘ ဆက်သွယ်မှု မှတ်တမ်း"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Pick a parent, choose channel and direction, write what was said and the outcome.",
            "မိဘကိုရွေး၊ ချန်နယ် နှင့် ဆက်သွယ်သူကိုရွေး၊ ပြောခဲ့သည်များ နှင့် ရလဒ်ကို ရေးပါ။",
          ],
          [
            "Shared Parent-Teacher Meetings appear in the same history.",
            "မျှဝေထားသော မိဘ-ဆရာ တွေ့ဆုံပွဲများလည်း ဤမှတ်တမ်းတွင် ပေါ်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cs-comms.jpg",
            caption: ["Parent contact log", "မိဘ ဆက်သွယ်မှု မှတ်တမ်း"],
          },
        ],
      },
      {
        title: ["Renewal", "သင်တန်းသက်တမ်းတိုး"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Contact families whose package is ending; record Continue, Declined or Withdraw.",
            "ပက်ကေ့ဂျ်ကုန်ခါနီး မိသားစုများကို ဆက်သွယ်ပြီး Continue, Declined သို့မဟုတ် Withdraw ကို မှတ်ပါ။",
          ],
          [
            "**Payment ending soon** at the top of the board lists children with 3 or fewer paid classes left, or whose package is valid for 14 days or less (both numbers are in [[Business rules]]). Press **Log contact** after calling the parent. The child leaves the list when the renewal payment is recorded or the family says they are not continuing.",
            "Board ထိပ်ရှိ **Payment ending soon** တွင် ငွေပေးထားသော အတန်း ၃ ခု သို့မဟုတ် ထို့အောက်သာကျန်သူ၊ သို့မဟုတ် package သက်တမ်း ၁၄ ရက်အတွင်း ကုန်မည့်သူများကို ပြသည် (ဂဏန်းနှစ်ခုလုံး [[Business rules]] တွင်ရှိသည်)။ မိဘကိုဖုန်းဆက်ပြီးနောက် **Log contact** ကိုနှိပ်ပါ။ သက်တမ်းတိုးငွေ မှတ်တမ်းတင်ပြီး သို့မဟုတ် ဆက်မတက်ကြောင်း ပြောပြီးနောက် စာရင်းမှ ပျောက်သည်။",
          ],
          [
            "RM, CS and the Center Manager get a notification when a child enters the list, and again at 1 paid class left. The orange badge also shows on the student page.",
            "ကလေးတစ်ဦး စာရင်းထဲဝင်လာချိန် နှင့် ငွေပေးထားသောအတန်း ၁ ခုသာကျန်ချိန်တွင် RM၊ CS နှင့် Center Manager ထံ အသိပေးချက်ရောက်သည်။ လိမ္မော်ရောင် အမှတ်အသားကို ကျောင်းသားစာမျက်နှာတွင်လည်း ပြသည်။",
          ],
          [
            "Each morning you are told when a seat frees up in a class a family has asked to move to — open [[Class-time changes]] to move them.",
            "မိသားစုတစ်စု ပြောင်းရွှေ့လိုသော အတန်းတွင် နေရာလွတ်ပေါ်လာပါက နံနက်တိုင်း အသိပေးမည် — [[Class-time changes]] ကိုဖွင့်၍ ပြောင်းပေးပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "cs-renewal.jpg",
            caption: ["Renewal", "သင်တန်းသက်တမ်းတိုး"],
          },
        ],
      },
    ],
  },
  {
    id: "rm",
    set: "RELATIONSHIP_SALES",
    scope: "OWN_BRANCH",
    demo: "u6@shichida.demo",
    name: ["Relationship Manager (RM)", "ဆက်ဆံရေးမန်နေဂျာ (RM)"],
    short: [
      "Royal Club families, walk-in leads, meeting notes",
      "Royal Club မိသားစု၊ walk-in စုံစမ်းမှု၊ တွေ့ဆုံမှုမှတ်တမ်း",
    ],
    day: [
      [
        "Follow up your leads and Royal Club families from the dashboard.",
        "Dashboard မှ သင်၏ စုံစမ်းသူများ နှင့် Royal Club မိသားစုများကို ဆက်သွယ်ပါ။",
      ],
      [
        "Read Parent-Teacher Meeting notes shared for your branch's families.",
        "သင့်ဌာနခွဲ မိသားစုများအတွက် မျှဝေထားသော မိဘ-ဆရာ တွေ့ဆုံမှုမှတ်တမ်းများကို ဖတ်ပါ။",
      ],
    ],
    guides: [
      {
        title: ["DA result and sharing it", "DA ရလဒ်နှင့် မျှဝေခြင်း"],
        isNew: true,
        phone: false,
        steps: [
          [
            "On the inquiry, [[DA result]] shows the child's result once the HI has approved it. After telling the parent, press [[Result shared with parent]].",
            "Inquiry တွင် HI အတည်ပြုပြီးနောက် [[DA result]] ကို ပြသည်။ မိဘအား ပြောပြပြီးနောက် [[Result shared with parent]] ကိုနှိပ်ပါ။",
          ],
          [
            "At school, the parent can fill the DA form on a school tablet: press [[Open here (at school)]] next to the link.",
            "ကျောင်းတွင် မိဘက ကျောင်း tablet ဖြင့် DA form ကို ဖြည့်နိုင်သည် — link ဘေးရှိ [[Open here (at school)]] ကိုနှိပ်ပါ။",
          ],
          [
            "The DA form saves every tick by itself, in all four sections (Physical, Sensory, Language, Social) — switching sections or reloading the page keeps them. The review step shows how many are ticked in each section and in total before the parent submits.",
            "DA form သည် အပိုင်း လေးခုလုံး (Physical, Sensory, Language, Social) ရှိ အမှန်ခြစ်တိုင်းကို အလိုအလျောက် သိမ်းသည် — အပိုင်းပြောင်းခြင်း သို့မဟုတ် စာမျက်နှာကို ပြန်ဖွင့်ခြင်းဖြင့် မပျောက်ပါ။ မိဘ မတင်မီ review အဆင့်တွင် အပိုင်းတစ်ခုစီနှင့် စုစုပေါင်း အမှန်ခြစ်အရေအတွက်ကို ပြသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-da-result.jpg",
            caption: ["DA result on the inquiry", "Inquiry ရှိ DA ရလဒ်"],
          },
        ],
      },
      {
        title: ["Registration paths", "စာရင်းသွင်းနည်းလမ်းများ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "A trial class, a DA test and a School Visit are all optional before registering — a family can also [[Register]] straight away.",
            "စာရင်းမသွင်းမီ Trial class၊ DA test နှင့် School Visit အားလုံးသည် မဖြစ်မနေ မဟုတ်ပါ — မိသားစုတစ်စုသည် [[Register]] ကို တိုက်ရိုက်လည်း လုပ်နိုင်သည်။",
          ],
          [
            "Every new student must still do a DA test and a School Visit before the first class. One done during the inquiry counts and is not repeated.",
            "ကျောင်းသားသစ်တိုင်း ပထမဆုံးအတန်းမတိုင်မီ DA test နှင့် School Visit ကို ပြီးရပါမည်။ Inquiry အဆင့်တွင် ပြီးထားလျှင် ထပ်မလုပ်ရပါ။",
          ],
          [
            "Free registration: choose Waive, FOC or Waived (sibling) as the treatment. The amount is MMK 0 and there are no payment details. Waive and FOC need a reason; Waived (sibling) needs the brother or sister already at Shichida (found by the parent's phone number). No approval is needed. Fees → Registration fees shows the reason or sibling and who waived it.",
            "အခမဲ့ စာရင်းသွင်းခြင်း — Treatment တွင် Waive၊ FOC သို့မဟုတ် Waived (sibling) ကို ရွေးပါ။ ပမာဏသည် MMK 0 ဖြစ်ပြီး ငွေပေးချေမှု အသေးစိတ် မလိုပါ။ Waive နှင့် FOC တွင် အကြောင်းပြချက် ထည့်ရပါမည်၊ Waived (sibling) တွင် Shichida တွင် တက်ရောက်နေသော မောင်နှမကို ရွေးရပါမည် (မိဘ၏ ဖုန်းနံပါတ်ဖြင့် ရှာသည်)။ ခွင့်ပြုချက် မလိုပါ။ Fees → Registration fees တွင် အကြောင်းပြချက် သို့မဟုတ် မောင်နှမ နှင့် waive လုပ်သူကို ပြသည်။",
          ],
          [
            "After registration: if a class has a free seat, press [[Enrol or add to waiting list]]; if not, the Enrol page adds the child to the waiting list.",
            "စာရင်းသွင်းပြီးနောက် — နေရာလွတ်ရှိသော အတန်းရှိလျှင် [[Enrol or add to waiting list]] ကိုနှိပ်ပါ၊ မရှိလျှင် Enrol စာမျက်နှာမှ waiting list သို့ ထည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: [
              "Inquiry page: visit, register or enrol on the spot",
              "Inquiry စာမျက်နှာ — visit၊ register သို့မဟုတ် enrol ချက်ချင်းလုပ်ခြင်း",
            ],
          },
        ],
      },
      {
        title: [
          "School Visit and the check before the first class",
          "School Visit နှင့် ပထမအတန်းမတိုင်မီ စစ်ဆေးခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On the inquiry's [[School visit]] card, book the date and time, then press [[Mark visit done]] when the family has come.",
            "Inquiry ရှိ [[School visit]] ကတ်တွင် ရက်နှင့်အချိန် သတ်မှတ်ပြီး မိသားစုရောက်လာသောအခါ [[Mark visit done]] ကိုနှိပ်ပါ။",
          ],
          [
            "A family on a visit can register and enrol on the spot: [[Next, on the spot]] offers Register (CS records the fee), then Enrol.",
            "လာရောက်လည်ပတ်နေသော မိသားစုကို ချက်ချင်း စာရင်းသွင်းနိုင်သည် — [[Next, on the spot]] မှ Register (CS က ကြေးငွေမှတ်တမ်းတင်) ပြီး Enrol ကို နှိပ်ပါ။",
          ],
          [
            "[[Enrollment]] → [[Before the first class]] lists every new student still missing the DA test or the School Visit, soonest start first. Follow these up — the class can still go ahead.",
            "[[Enrollment]] → [[Before the first class]] တွင် DA test သို့မဟုတ် School Visit မပြီးသေးသော ကျောင်းသားသစ်များကို အစောဆုံးစမည့်သူမှ စ၍ ပြသည်။ ဆက်လက်လိုက်ပါ — အတန်းကိုမူ ဆက်တက်နိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-prestart-board.jpg",
            caption: [
              "Before the first class, on Enrollment",
              "Enrollment ရှိ ပထမအတန်းမတိုင်မီ စာရင်း",
            ],
          },
        ],
      },
      {
        title: [
          "Confirm the school visit (after registration)",
          "ကျောင်းလာရောက်ချိန် အတည်ပြုခြင်း (စာရင်းသွင်းပြီးနောက်)",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "A [[School visit requested]] notification tells you the parent's preferred date and slot. Open the inquiry.",
            "[[School visit requested]] အကြောင်းကြားချက်တွင် မိဘလိုချင်သော ရက်နှင့်အချိန်ပါသည်။ စုံစမ်းမှုကို ဖွင့်ပါ။",
          ],
          [
            "In [[School visit]] press [[Set visit date & time]], enter the agreed date and time, and save. It is logged on the inquiry.",
            "[[School visit]] တွင် [[Set visit date & time]] ကိုနှိပ်ပြီး သဘောတူထားသော ရက်နှင့်အချိန်ကို ဖြည့်ကာ သိမ်းပါ။ စုံစမ်းမှုမှတ်တမ်းတွင် ပါသွားမည်။",
          ],
          [
            "After registration, enter the visit as well. Then, if a class has a free seat, go straight to [[Enrol]]; if not, add the child to the [[Waiting list]] from the Enrol page.",
            "စာရင်းသွင်းပြီးနောက်တွင်လည်း လာရောက်ချိန်ကို ဖြည့်ပါ။ ထို့နောက် နေရာလွတ်ရှိသော အတန်းရှိလျှင် [[Enrol]] သို့ တိုက်ရိုက်သွားပါ၊ မရှိလျှင် Enrol စာမျက်နှာမှ [[Waiting list]] သို့ ထည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: ["The School visit card", "School visit ကတ်"],
          },
        ],
      },
      {
        title: [
          "Send the Enrollment Form to the parent",
          "စာရင်းသွင်းလွှာကို မိဘထံ ပေးပို့ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Open the inquiry and find [[Enrollment Form (parent)]]. Press [[Create link]], then [[Copy message]] and send it by Viber — the message is in English and Myanmar.",
            "စုံစမ်းမှုကိုဖွင့်ပြီး [[Enrollment Form (parent)]] တွင် [[Create link]] ကိုနှိပ်ပါ။ [[Copy message]] ဖြင့် ကူးပြီး Viber မှ ပို့ပါ — စာသားသည် အင်္ဂလိပ်/မြန်မာ နှစ်ဘာသာ ဖြစ်သည်။",
          ],
          [
            "The parent fills in the child and family details, reads the Terms & Conditions and accepts them with the pledge. The link works for 14 days.",
            "မိဘက ကလေးနှင့် မိသားစုအချက်အလက်များ ဖြည့်ပြီး စည်းကမ်းချက်များကို ဖတ်ကာ ကတိနှင့်အတူ သဘောတူရမည်။ လင့်ခ်သည် ၁၄ ရက် အသုံးပြုနိုင်သည်။",
          ],
          [
            "The status shows Sent → Opened → Submitted. [[View answers]] shows what the parent entered; you are notified when it arrives.",
            "အခြေအနေသည် Sent → Opened → Submitted ဟု ပြမည်။ [[View answers]] တွင် မိဘဖြည့်သည်များ ကြည့်နိုင်ပြီး ရောက်လာလျှင် အကြောင်းကြားချက် ရမည်။",
          ],
          [
            "When you press [[Enrol]], the parent's answers are filled in for you — check them, choose the package and class, and save. Then the new-student interview opens straight away.",
            "[[Enrol]] ကိုနှိပ်လျှင် မိဘ၏ အဖြေများ အလိုအလျောက် ဖြည့်ပြီးသားဖြစ်မည် — စစ်ဆေးပြီး ပက်ကေ့ဂျ်နှင့် အတန်းရွေးကာ သိမ်းပါ။ ထို့နောက် ကျောင်းသားသစ် အင်တာဗျူးပုံစံ ချက်ချင်းပွင့်လာမည်။",
          ],
          [
            "The registration fee must be paid at least 7 days (the setting) before the first session. If it was paid later, the Enrol page says when it was paid and the earliest first session you can choose — pick that date or [[Reserve seat, start later]].",
            "မှတ်ပုံတင်ကြေးကို ပထမအတန်း မတိုင်မီ အနည်းဆုံး ၇ ရက် (setting) ကြိုပေးရမည်။ နောက်ကျပေးထားလျှင် Enrol စာမျက်နှာတွင် ပေးသည့်နေ့နှင့် ရွေးနိုင်သော အစောဆုံး ပထမအတန်းနေ့ကို ပြသည် — ထိုနေ့ကို ရွေးပါ သို့မဟုတ် [[Reserve seat, start later]] ကို ရွေးပါ။",
          ],
        ],
        callout: [
          "[[Send a new link]] replaces the old one; [[Revoke]] stops a link working.",
          "[[Send a new link]] သည် လင့်ခ်ဟောင်းကို အစားထိုးသည်။ [[Revoke]] သည် လင့်ခ်ကို ပိတ်သည်။",
        ],
        images: [
          {
            file: "flow-enrollment-form.jpg",
            caption: [
              "Enrollment Form link on the inquiry",
              "Inquiry ရှိ Enrollment Form လင့်ခ်",
            ],
          },
        ],
      },
      {
        title: [
          "Royal Club special placement",
          "Royal Club အထူးနေရာချထားခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Some families join a club level for a special consideration (e.g. a celebrity's children) rather than by points and months.",
            "မိသားစုအချို့ကို အမှတ်နှင့် လအရေအတွက်ဖြင့်မဟုတ်ဘဲ အထူးအခြေအနေ (ဥပမာ နာမည်ကျော်သူ၏ကလေးများ) ဖြင့် club အဆင့်သို့ ထည့်သွင်းနိုင်သည်။",
          ],
          [
            "At enrolment: on the Enrol page choose [[Royal Club special placement]] (Gold, Platinum, Diamond or VIP) and write the reason.",
            "စာရင်းသွင်းချိန်တွင် — Enrol စာမျက်နှာရှိ [[Royal Club special placement]] (Gold, Platinum, Diamond သို့မဟုတ် VIP) ကိုရွေးပြီး အကြောင်းပြချက် ရေးပါ။",
          ],
          [
            "Later: on [[Club book]] press [[Edit]] on the family, choose the [[Club level]] and give the reason. Choose [[Earned (points and months)]] to remove the placement.",
            "နောက်ပိုင်းတွင် — [[Club book]] တွင် မိသားစု၏ [[Edit]] ကိုနှိပ်ပြီး [[Club level]] ကိုရွေးကာ အကြောင်းပြချက် ပေးပါ။ ဖယ်ရှားရန် [[Earned (points and months)]] ကို ရွေးပါ။",
          ],
        ],
        callout: [
          "Only the RM and management can place a family; the reason is shown on the Club book and kept in the audit log.",
          "RM နှင့် စီမံခန့်ခွဲသူများသာ ထည့်သွင်းနိုင်သည်။ အကြောင်းပြချက်ကို Club စာရင်းတွင် ပြပြီး audit log တွင် သိမ်းထားသည်။",
        ],
        images: [
          {
            file: "flow-royal-placement.jpg",
            caption: [
              "Club level and reason",
              "Club အဆင့် နှင့် အကြောင်းပြချက်",
            ],
          },
        ],
      },
      {
        title: [
          "Filter the available classes",
          "နေရာလွတ်အတန်းများကို စစ်ထုတ်ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "On [[Available Class List]] use the filters above the table: [[Seats]] (free / arranged / closed), [[Day]], [[Teacher]], [[Lesson age]] and, for head office, [[Branch]].",
            "[[Available Class List]] တွင် ဇယားအပေါ်ရှိ filter များ — [[Seats]] (လွတ် / စီစဉ်ပြီး / ပြည့်)၊ [[Day]]၊ [[Teacher]]၊ [[Lesson age]] နှင့် ရုံးချုပ်အတွက် [[Branch]] ကို သုံးပါ။",
          ],
          [
            "Search finds a teacher, student, contact or lesson. [[Clear filters]] shows everything again; the filters stay in the page link, so you can share a filtered list.",
            "ရှာဖွေရေးတွင် ဆရာ၊ ကျောင်းသား၊ ဖုန်း သို့မဟုတ် သင်ခန်းစာကို ရှာနိုင်သည်။ [[Clear filters]] ဖြင့် အားလုံးပြန်ပြမည်။ filter များသည် လင့်ခ်တွင် ပါသဖြင့် မျှဝေနိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-available-classes.jpg",
            caption: [
              "Available classes with filters",
              "စစ်ထုတ်ချက်များပါ Available classes",
            ],
          },
        ],
      },
      {
        title: ["RM dashboard", "RM ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Open leads with follow-ups due, pending leave and renewals for your families.",
            "ဆက်သွယ်ရန် ရက်ရောက်သော စုံစမ်းသူများ၊ စောင့်ဆိုင်းဆဲခွင့် နှင့် သက်တမ်းတိုးရန်များ။",
          ],
          [
            "**Payment ending soon** lists your branch's children who are nearly out of paid classes or whose package ends soon, with the parent's phone and a **Log contact** button. [[Renewal]] → **Retention by teacher** shows each teacher's monthly retention.",
            "**Payment ending soon** တွင် ငွေပေးထားသောအတန်း ကုန်ခါနီး သို့မဟုတ် package မကြာမီကုန်မည့် ဌာနခွဲ၏ ကလေးများကို မိဘဖုန်းနံပါတ် နှင့် **Log contact** ခလုတ်ဖြင့် ပြသည်။ [[Renewal]] → **Retention by teacher** တွင် ဆရာတစ်ဦးချင်း၏ လစဉ် ထိန်းသိမ်းမှုကို ပြသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "rm-dashboard.jpg",
            caption: ["RM dashboard", "RM ပင်မစာမျက်နှာ"],
          },
        ],
      },
      {
        title: [
          "Meeting notes in the parent's history",
          "မိဘမှတ်တမ်းထဲရှိ တွေ့ဆုံမှုမှတ်တမ်း",
        ],
        isNew: false,
        phone: false,
        steps: [
          [
            "When an instructor shares a meeting note you get a notification with a link to it.",
            "ဆရာက တွေ့ဆုံမှုမှတ်တမ်း မျှဝေလျှင် လင့်ခ်ပါ အသိပေးချက် ရရှိမည်။",
          ],
          [
            "The meeting also appears in [[Parent contact log]] under that parent.",
            "ထိုတွေ့ဆုံပွဲသည် [[Parent contact log]] တွင် ထိုမိဘအောက်၌လည်း ပေါ်မည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "rm-comms.jpg",
            caption: [
              "Parent history with the shared meeting",
              "မျှဝေထားသော တွေ့ဆုံပွဲပါ မိဘမှတ်တမ်း",
            ],
          },
        ],
      },
      {
        title: ["Parent meetings (read only)", "မိဘတွေ့ဆုံပွဲများ (ဖတ်ရန်သာ)"],
        isNew: false,
        phone: false,
        steps: [
          [
            "See shared notes for your branch and whether you have read them.",
            "သင့်ဌာနခွဲအတွက် မျှဝေထားသော မှတ်တမ်းများ နှင့် ဖတ်ပြီး/မဖတ်ရသေး ကို ကြည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "rm-meetings.jpg",
            caption: ["Parent meetings", "မိဘတွေ့ဆုံပွဲများ"],
          },
        ],
      },
      {
        title: ["Royal Club", "Royal Club"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Manage member families, points, tiers and events.",
            "အသင်းဝင်မိသားစု၊ အမှတ်၊ အဆင့် နှင့် ပွဲများကို စီမံပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "rm-royal.jpg",
            caption: ["Royal Club", "Royal Club"],
          },
        ],
      },
    ],
  },
  {
    id: "sale",
    set: "SALES",
    scope: "ALL_BRANCHES",
    demo: "u1@shichida.demo",
    name: ["Sale", "အရောင်းဝန်ထမ်း (Sale)"],
    short: [
      "Works own leads through trial and enrollment",
      "ကိုယ်ပိုင် စုံစမ်းသူများကို စမ်းသပ်အတန်းမှ စာရင်းသွင်းအထိ",
    ],
    day: [
      [
        "Open [[Inquiries]] and follow up your own inquiries. An inquiry belongs to whoever entered it; the Sale Manager can hand it to someone else.",
        "[[Inquiries]] ကိုဖွင့်ပြီး သင့်ကိုယ်ပိုင် စုံစမ်းမှုများကို ဆက်သွယ်ပါ။ စုံစမ်းမှုသည် ထည့်သွင်းသူ၏ ပိုင်ဆိုင်မှုဖြစ်ပြီး Sale Manager က အခြားသူထံ လွှဲပေးနိုင်သည်။",
      ],
      [
        "Book trials, then enroll the child in [[Enrollment]].",
        "စမ်းသပ်အတန်း စီစဉ်ပြီး [[Enrollment]] တွင် ကလေးကို စာရင်းသွင်းပါ။",
      ],
    ],
    guides: [
      {
        title: ["DA result and sharing it", "DA ရလဒ်နှင့် မျှဝေခြင်း"],
        isNew: true,
        phone: false,
        steps: [
          [
            "On the inquiry, [[DA result]] shows the child's result once the HI has approved it. After telling the parent, press [[Result shared with parent]].",
            "Inquiry တွင် HI အတည်ပြုပြီးနောက် [[DA result]] ကို ပြသည်။ မိဘအား ပြောပြပြီးနောက် [[Result shared with parent]] ကိုနှိပ်ပါ။",
          ],
          [
            "At school, the parent can fill the DA form on a school tablet: press [[Open here (at school)]] next to the link.",
            "ကျောင်းတွင် မိဘက ကျောင်း tablet ဖြင့် DA form ကို ဖြည့်နိုင်သည် — link ဘေးရှိ [[Open here (at school)]] ကိုနှိပ်ပါ။",
          ],
          [
            "The DA form saves every tick by itself, in all four sections (Physical, Sensory, Language, Social) — switching sections or reloading the page keeps them. The review step shows how many are ticked in each section and in total before the parent submits.",
            "DA form သည် အပိုင်း လေးခုလုံး (Physical, Sensory, Language, Social) ရှိ အမှန်ခြစ်တိုင်းကို အလိုအလျောက် သိမ်းသည် — အပိုင်းပြောင်းခြင်း သို့မဟုတ် စာမျက်နှာကို ပြန်ဖွင့်ခြင်းဖြင့် မပျောက်ပါ။ မိဘ မတင်မီ review အဆင့်တွင် အပိုင်းတစ်ခုစီနှင့် စုစုပေါင်း အမှန်ခြစ်အရေအတွက်ကို ပြသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-da-result.jpg",
            caption: ["DA result on the inquiry", "Inquiry ရှိ DA ရလဒ်"],
          },
        ],
      },
      {
        title: ["Registration paths", "စာရင်းသွင်းနည်းလမ်းများ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "A trial class, a DA test and a School Visit are all optional before registering — a family can also [[Register]] straight away.",
            "စာရင်းမသွင်းမီ Trial class၊ DA test နှင့် School Visit အားလုံးသည် မဖြစ်မနေ မဟုတ်ပါ — မိသားစုတစ်စုသည် [[Register]] ကို တိုက်ရိုက်လည်း လုပ်နိုင်သည်။",
          ],
          [
            "Every new student must still do a DA test and a School Visit before the first class. One done during the inquiry counts and is not repeated.",
            "ကျောင်းသားသစ်တိုင်း ပထမဆုံးအတန်းမတိုင်မီ DA test နှင့် School Visit ကို ပြီးရပါမည်။ Inquiry အဆင့်တွင် ပြီးထားလျှင် ထပ်မလုပ်ရပါ။",
          ],
          [
            "Free registration: choose Waive, FOC or Waived (sibling) as the treatment. The amount is MMK 0 and there are no payment details. Waive and FOC need a reason; Waived (sibling) needs the brother or sister already at Shichida (found by the parent's phone number). No approval is needed. Fees → Registration fees shows the reason or sibling and who waived it.",
            "အခမဲ့ စာရင်းသွင်းခြင်း — Treatment တွင် Waive၊ FOC သို့မဟုတ် Waived (sibling) ကို ရွေးပါ။ ပမာဏသည် MMK 0 ဖြစ်ပြီး ငွေပေးချေမှု အသေးစိတ် မလိုပါ။ Waive နှင့် FOC တွင် အကြောင်းပြချက် ထည့်ရပါမည်၊ Waived (sibling) တွင် Shichida တွင် တက်ရောက်နေသော မောင်နှမကို ရွေးရပါမည် (မိဘ၏ ဖုန်းနံပါတ်ဖြင့် ရှာသည်)။ ခွင့်ပြုချက် မလိုပါ။ Fees → Registration fees တွင် အကြောင်းပြချက် သို့မဟုတ် မောင်နှမ နှင့် waive လုပ်သူကို ပြသည်။",
          ],
          [
            "After registration: if a class has a free seat, press [[Enrol or add to waiting list]]; if not, the Enrol page adds the child to the waiting list.",
            "စာရင်းသွင်းပြီးနောက် — နေရာလွတ်ရှိသော အတန်းရှိလျှင် [[Enrol or add to waiting list]] ကိုနှိပ်ပါ၊ မရှိလျှင် Enrol စာမျက်နှာမှ waiting list သို့ ထည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: [
              "Inquiry page: visit, register or enrol on the spot",
              "Inquiry စာမျက်နှာ — visit၊ register သို့မဟုတ် enrol ချက်ချင်းလုပ်ခြင်း",
            ],
          },
        ],
      },
      {
        title: [
          "School Visit and the child's nickname",
          "ကျောင်းလာရောက်လေ့လာခြင်း နှင့် ကလေး၏ ချစ်စနိုးအမည်",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "In [[New inquiry]] fill in [[Child's nickname]] if the parent gives one — it is carried into the enrollment form.",
            "[[New inquiry]] တွင် မိဘပြောပြသော ကလေး၏ ချစ်စနိုးအမည်ကို [[Child's nickname]] တွင် ဖြည့်ပါ — စာရင်းသွင်းလွှာသို့ အလိုအလျောက် ပါသွားမည်။",
          ],
          [
            "If the parent wants to visit the school, set [[Condition]] to **School Visit** and enter the [[Preferred date]] and [[Preferred time slot]] they ask for.",
            "မိဘက ကျောင်းလာကြည့်လိုပါက [[Condition]] ကို **School Visit** ဟုရွေးပြီး မိဘလိုချင်သော [[Preferred date]] နှင့် [[Preferred time slot]] ကို ဖြည့်ပါ။",
          ],
          [
            "Saving hands the visit to the RM team (CS / RM) — they get a notification and confirm the actual date and time.",
            "သိမ်းလိုက်သည်နှင့် RM အဖွဲ့ (CS / RM) ထံ အကြောင်းကြားချက် ရောက်ပြီး ၎င်းတို့က ရက်နှင့်အချိန် အတည်ပြုပါမည်။",
          ],
        ],
        callout: [
          "You can also change the Condition later in the inquiry's detail.",
          "Condition ကို စုံစမ်းမှု အသေးစိတ်တွင် နောက်မှလည်း ပြောင်းနိုင်သည်။",
        ],
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: ["The School visit card", "School visit ကတ်"],
          },
        ],
      },
      {
        title: [
          "Send the Enrollment Form to the parent",
          "စာရင်းသွင်းလွှာကို မိဘထံ ပေးပို့ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Open the inquiry and find [[Enrollment Form (parent)]]. Press [[Create link]], then [[Copy message]] and send it by Viber — the message is in English and Myanmar.",
            "စုံစမ်းမှုကိုဖွင့်ပြီး [[Enrollment Form (parent)]] တွင် [[Create link]] ကိုနှိပ်ပါ။ [[Copy message]] ဖြင့် ကူးပြီး Viber မှ ပို့ပါ — စာသားသည် အင်္ဂလိပ်/မြန်မာ နှစ်ဘာသာ ဖြစ်သည်။",
          ],
          [
            "The parent fills in the child and family details, reads the Terms & Conditions and accepts them with the pledge. The link works for 14 days.",
            "မိဘက ကလေးနှင့် မိသားစုအချက်အလက်များ ဖြည့်ပြီး စည်းကမ်းချက်များကို ဖတ်ကာ ကတိနှင့်အတူ သဘောတူရမည်။ လင့်ခ်သည် ၁၄ ရက် အသုံးပြုနိုင်သည်။",
          ],
          [
            "The status shows Sent → Opened → Submitted. [[View answers]] shows what the parent entered; you are notified when it arrives.",
            "အခြေအနေသည် Sent → Opened → Submitted ဟု ပြမည်။ [[View answers]] တွင် မိဘဖြည့်သည်များ ကြည့်နိုင်ပြီး ရောက်လာလျှင် အကြောင်းကြားချက် ရမည်။",
          ],
          [
            "When you press [[Enrol]], the parent's answers are filled in for you — check them, choose the package and class, and save. Then the new-student interview opens straight away.",
            "[[Enrol]] ကိုနှိပ်လျှင် မိဘ၏ အဖြေများ အလိုအလျောက် ဖြည့်ပြီးသားဖြစ်မည် — စစ်ဆေးပြီး ပက်ကေ့ဂျ်နှင့် အတန်းရွေးကာ သိမ်းပါ။ ထို့နောက် ကျောင်းသားသစ် အင်တာဗျူးပုံစံ ချက်ချင်းပွင့်လာမည်။",
          ],
          [
            "The registration fee must be paid at least 7 days (the setting) before the first session. If it was paid later, the Enrol page says when it was paid and the earliest first session you can choose — pick that date or [[Reserve seat, start later]].",
            "မှတ်ပုံတင်ကြေးကို ပထမအတန်း မတိုင်မီ အနည်းဆုံး ၇ ရက် (setting) ကြိုပေးရမည်။ နောက်ကျပေးထားလျှင် Enrol စာမျက်နှာတွင် ပေးသည့်နေ့နှင့် ရွေးနိုင်သော အစောဆုံး ပထမအတန်းနေ့ကို ပြသည် — ထိုနေ့ကို ရွေးပါ သို့မဟုတ် [[Reserve seat, start later]] ကို ရွေးပါ။",
          ],
        ],
        callout: [
          "[[Send a new link]] replaces the old one; [[Revoke]] stops a link working.",
          "[[Send a new link]] သည် လင့်ခ်ဟောင်းကို အစားထိုးသည်။ [[Revoke]] သည် လင့်ခ်ကို ပိတ်သည်။",
        ],
        images: [
          {
            file: "flow-enrollment-form.jpg",
            caption: [
              "Enrollment Form link on the inquiry",
              "Inquiry ရှိ Enrollment Form လင့်ခ်",
            ],
          },
        ],
      },
      {
        title: ["Sales dashboard", "အရောင်း ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Your leads, conversions and progress against target.",
            "သင်၏ စုံစမ်းသူများ၊ ပြောင်းလဲမှု နှင့် ပစ်မှတ်ဆီသို့ တိုးတက်မှု။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "sale-dashboard.jpg",
            caption: ["Sales dashboard", "အရောင်း ပင်မစာမျက်နှာ"],
          },
        ],
      },
      {
        title: ["Inquiries", "စုံစမ်းမေးမြန်းမှုများ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Each lead moves from new contact → trial → DA → registration. Log every follow-up.",
            "စုံစမ်းသူတိုင်း ပထမဆက်သွယ်မှု → စမ်းသပ်အတန်း → DA → စာရင်းသွင်း အဆင့်ဆင့်သွားသည်။ ဆက်သွယ်မှုတိုင်းကို မှတ်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "sale-inquiries.jpg",
            caption: ["Inquiries", "စုံစမ်းမေးမြန်းမှုများ"],
          },
        ],
      },
      {
        title: ["Enrollment", "စာရင်းသွင်းခြင်း"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Choose class and package, then confirm the registration.",
            "အတန်း နှင့် ပက်ကေ့ဂျ်ကိုရွေးပြီး စာရင်းသွင်းမှုကို အတည်ပြုပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "sale-enrollment.jpg",
            caption: ["Enrollment", "စာရင်းသွင်းခြင်း"],
          },
        ],
      },
    ],
  },
  {
    id: "salemgr",
    set: "SALES_MANAGEMENT",
    scope: "ALL_BRANCHES",
    demo: "u7@shichida.demo",
    name: ["Sale Manager", "အရောင်းမန်နေဂျာ"],
    short: [
      "Sets targets, approves enrollments, watches the pipeline",
      "ပစ်မှတ်သတ်မှတ်၊ စာရင်းသွင်းမှုအတည်ပြု၊ pipeline ကြည့်",
    ],
    day: [
      [
        "Review the team's pipeline and conversions.",
        "အဖွဲ့၏ pipeline နှင့် ပြောင်းလဲမှုများကို ပြန်ကြည့်ပါ။",
      ],
      [
        "**Today's tasks** shows your own new inquiries and follow-ups, plus the team's inquiries with no owner and overdue follow-ups.",
        "**Today's tasks** တွင် သင့်ကိုယ်ပိုင် စုံစမ်းမှုအသစ်နှင့် နောက်ဆက်တွဲများ၊ အဖွဲ့၏ ပိုင်ရှင်မရှိသော စုံစမ်းမှုများ နှင့် ရက်လွန်နောက်ဆက်တွဲများကို ပြသည်။",
      ],
      [
        "Each inquiry belongs to whoever entered it. To hand one to another salesperson, press the owner's name on the [[Inquiries]] board and pick someone — every hand-over is written to the Audit log.",
        "စုံစမ်းမှုတိုင်းသည် ထည့်သွင်းသူ၏ ပိုင်ဆိုင်မှု ဖြစ်သည်။ အခြားအရောင်းဝန်ထမ်းထံ လွှဲရန် [[Inquiries]] board ရှိ ပိုင်ရှင်အမည်ကို နှိပ်ပြီး ရွေးပါ — လွှဲပြောင်းမှုတိုင်းကို Audit log တွင် မှတ်တမ်းတင်သည်။",
      ],
      [
        "Set and track monthly sales targets.",
        "လစဉ် အရောင်းပစ်မှတ်များကို သတ်မှတ်ပြီး စောင့်ကြည့်ပါ။",
      ],
    ],
    guides: [
      {
        title: ["DA result and sharing it", "DA ရလဒ်နှင့် မျှဝေခြင်း"],
        isNew: true,
        phone: false,
        steps: [
          [
            "On the inquiry, [[DA result]] shows the child's result once the HI has approved it. After telling the parent, press [[Result shared with parent]].",
            "Inquiry တွင် HI အတည်ပြုပြီးနောက် [[DA result]] ကို ပြသည်။ မိဘအား ပြောပြပြီးနောက် [[Result shared with parent]] ကိုနှိပ်ပါ။",
          ],
          [
            "At school, the parent can fill the DA form on a school tablet: press [[Open here (at school)]] next to the link.",
            "ကျောင်းတွင် မိဘက ကျောင်း tablet ဖြင့် DA form ကို ဖြည့်နိုင်သည် — link ဘေးရှိ [[Open here (at school)]] ကိုနှိပ်ပါ။",
          ],
          [
            "The DA form saves every tick by itself, in all four sections (Physical, Sensory, Language, Social) — switching sections or reloading the page keeps them. The review step shows how many are ticked in each section and in total before the parent submits.",
            "DA form သည် အပိုင်း လေးခုလုံး (Physical, Sensory, Language, Social) ရှိ အမှန်ခြစ်တိုင်းကို အလိုအလျောက် သိမ်းသည် — အပိုင်းပြောင်းခြင်း သို့မဟုတ် စာမျက်နှာကို ပြန်ဖွင့်ခြင်းဖြင့် မပျောက်ပါ။ မိဘ မတင်မီ review အဆင့်တွင် အပိုင်းတစ်ခုစီနှင့် စုစုပေါင်း အမှန်ခြစ်အရေအတွက်ကို ပြသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-da-result.jpg",
            caption: ["DA result on the inquiry", "Inquiry ရှိ DA ရလဒ်"],
          },
        ],
      },
      {
        title: ["Registration paths", "စာရင်းသွင်းနည်းလမ်းများ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "A trial class, a DA test and a School Visit are all optional before registering — a family can also [[Register]] straight away.",
            "စာရင်းမသွင်းမီ Trial class၊ DA test နှင့် School Visit အားလုံးသည် မဖြစ်မနေ မဟုတ်ပါ — မိသားစုတစ်စုသည် [[Register]] ကို တိုက်ရိုက်လည်း လုပ်နိုင်သည်။",
          ],
          [
            "Every new student must still do a DA test and a School Visit before the first class. One done during the inquiry counts and is not repeated.",
            "ကျောင်းသားသစ်တိုင်း ပထမဆုံးအတန်းမတိုင်မီ DA test နှင့် School Visit ကို ပြီးရပါမည်။ Inquiry အဆင့်တွင် ပြီးထားလျှင် ထပ်မလုပ်ရပါ။",
          ],
          [
            "Free registration: choose Waive, FOC or Waived (sibling) as the treatment. The amount is MMK 0 and there are no payment details. Waive and FOC need a reason; Waived (sibling) needs the brother or sister already at Shichida (found by the parent's phone number). No approval is needed. Fees → Registration fees shows the reason or sibling and who waived it.",
            "အခမဲ့ စာရင်းသွင်းခြင်း — Treatment တွင် Waive၊ FOC သို့မဟုတ် Waived (sibling) ကို ရွေးပါ။ ပမာဏသည် MMK 0 ဖြစ်ပြီး ငွေပေးချေမှု အသေးစိတ် မလိုပါ။ Waive နှင့် FOC တွင် အကြောင်းပြချက် ထည့်ရပါမည်၊ Waived (sibling) တွင် Shichida တွင် တက်ရောက်နေသော မောင်နှမကို ရွေးရပါမည် (မိဘ၏ ဖုန်းနံပါတ်ဖြင့် ရှာသည်)။ ခွင့်ပြုချက် မလိုပါ။ Fees → Registration fees တွင် အကြောင်းပြချက် သို့မဟုတ် မောင်နှမ နှင့် waive လုပ်သူကို ပြသည်။",
          ],
          [
            "After registration: if a class has a free seat, press [[Enrol or add to waiting list]]; if not, the Enrol page adds the child to the waiting list.",
            "စာရင်းသွင်းပြီးနောက် — နေရာလွတ်ရှိသော အတန်းရှိလျှင် [[Enrol or add to waiting list]] ကိုနှိပ်ပါ၊ မရှိလျှင် Enrol စာမျက်နှာမှ waiting list သို့ ထည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: [
              "Inquiry page: visit, register or enrol on the spot",
              "Inquiry စာမျက်နှာ — visit၊ register သို့မဟုတ် enrol ချက်ချင်းလုပ်ခြင်း",
            ],
          },
        ],
      },
      {
        title: [
          "School Visit and the child's nickname",
          "ကျောင်းလာရောက်လေ့လာခြင်း နှင့် ကလေး၏ ချစ်စနိုးအမည်",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "In [[New inquiry]] fill in [[Child's nickname]] if the parent gives one — it is carried into the enrollment form.",
            "[[New inquiry]] တွင် မိဘပြောပြသော ကလေး၏ ချစ်စနိုးအမည်ကို [[Child's nickname]] တွင် ဖြည့်ပါ — စာရင်းသွင်းလွှာသို့ အလိုအလျောက် ပါသွားမည်။",
          ],
          [
            "If the parent wants to visit the school, set [[Condition]] to **School Visit** and enter the [[Preferred date]] and [[Preferred time slot]] they ask for.",
            "မိဘက ကျောင်းလာကြည့်လိုပါက [[Condition]] ကို **School Visit** ဟုရွေးပြီး မိဘလိုချင်သော [[Preferred date]] နှင့် [[Preferred time slot]] ကို ဖြည့်ပါ။",
          ],
          [
            "Saving hands the visit to the RM team (CS / RM) — they get a notification and confirm the actual date and time.",
            "သိမ်းလိုက်သည်နှင့် RM အဖွဲ့ (CS / RM) ထံ အကြောင်းကြားချက် ရောက်ပြီး ၎င်းတို့က ရက်နှင့်အချိန် အတည်ပြုပါမည်။",
          ],
        ],
        callout: [
          "You can also change the Condition later in the inquiry's detail.",
          "Condition ကို စုံစမ်းမှု အသေးစိတ်တွင် နောက်မှလည်း ပြောင်းနိုင်သည်။",
        ],
        images: [
          {
            file: "flow-school-visit.jpg",
            caption: ["The School visit card", "School visit ကတ်"],
          },
        ],
      },
      {
        title: [
          "Send the Enrollment Form to the parent",
          "စာရင်းသွင်းလွှာကို မိဘထံ ပေးပို့ခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Open the inquiry and find [[Enrollment Form (parent)]]. Press [[Create link]], then [[Copy message]] and send it by Viber — the message is in English and Myanmar.",
            "စုံစမ်းမှုကိုဖွင့်ပြီး [[Enrollment Form (parent)]] တွင် [[Create link]] ကိုနှိပ်ပါ။ [[Copy message]] ဖြင့် ကူးပြီး Viber မှ ပို့ပါ — စာသားသည် အင်္ဂလိပ်/မြန်မာ နှစ်ဘာသာ ဖြစ်သည်။",
          ],
          [
            "The parent fills in the child and family details, reads the Terms & Conditions and accepts them with the pledge. The link works for 14 days.",
            "မိဘက ကလေးနှင့် မိသားစုအချက်အလက်များ ဖြည့်ပြီး စည်းကမ်းချက်များကို ဖတ်ကာ ကတိနှင့်အတူ သဘောတူရမည်။ လင့်ခ်သည် ၁၄ ရက် အသုံးပြုနိုင်သည်။",
          ],
          [
            "The status shows Sent → Opened → Submitted. [[View answers]] shows what the parent entered; you are notified when it arrives.",
            "အခြေအနေသည် Sent → Opened → Submitted ဟု ပြမည်။ [[View answers]] တွင် မိဘဖြည့်သည်များ ကြည့်နိုင်ပြီး ရောက်လာလျှင် အကြောင်းကြားချက် ရမည်။",
          ],
          [
            "When you press [[Enrol]], the parent's answers are filled in for you — check them, choose the package and class, and save. Then the new-student interview opens straight away.",
            "[[Enrol]] ကိုနှိပ်လျှင် မိဘ၏ အဖြေများ အလိုအလျောက် ဖြည့်ပြီးသားဖြစ်မည် — စစ်ဆေးပြီး ပက်ကေ့ဂျ်နှင့် အတန်းရွေးကာ သိမ်းပါ။ ထို့နောက် ကျောင်းသားသစ် အင်တာဗျူးပုံစံ ချက်ချင်းပွင့်လာမည်။",
          ],
          [
            "The registration fee must be paid at least 7 days (the setting) before the first session. If it was paid later, the Enrol page says when it was paid and the earliest first session you can choose — pick that date or [[Reserve seat, start later]].",
            "မှတ်ပုံတင်ကြေးကို ပထမအတန်း မတိုင်မီ အနည်းဆုံး ၇ ရက် (setting) ကြိုပေးရမည်။ နောက်ကျပေးထားလျှင် Enrol စာမျက်နှာတွင် ပေးသည့်နေ့နှင့် ရွေးနိုင်သော အစောဆုံး ပထမအတန်းနေ့ကို ပြသည် — ထိုနေ့ကို ရွေးပါ သို့မဟုတ် [[Reserve seat, start later]] ကို ရွေးပါ။",
          ],
        ],
        callout: [
          "[[Send a new link]] replaces the old one; [[Revoke]] stops a link working.",
          "[[Send a new link]] သည် လင့်ခ်ဟောင်းကို အစားထိုးသည်။ [[Revoke]] သည် လင့်ခ်ကို ပိတ်သည်။",
        ],
        images: [
          {
            file: "flow-enrollment-form.jpg",
            caption: [
              "Enrollment Form link on the inquiry",
              "Inquiry ရှိ Enrollment Form လင့်ခ်",
            ],
          },
        ],
      },
      {
        title: ["Sales management dashboard", "အရောင်းစီမံ ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Team performance, funnel and target progress.",
            "အဖွဲ့ စွမ်းဆောင်ရည်၊ funnel နှင့် ပစ်မှတ်တိုးတက်မှု။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "salemgr-dashboard.jpg",
            caption: [
              "Sale Manager dashboard",
              "အရောင်းမန်နေဂျာ ပင်မစာမျက်နှာ",
            ],
          },
        ],
      },
      {
        title: ["Sales targets", "အရောင်းပစ်မှတ်များ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Monthly targets per person, conversion ratio and incentive statements.",
            "လူတစ်ဦးချင်း လစဉ်ပစ်မှတ်၊ ပြောင်းလဲနှုန်း နှင့် ဆုကြေးရှင်းတမ်း။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "salemgr-sales.jpg",
            caption: ["Sales targets", "အရောင်းပစ်မှတ်များ"],
          },
        ],
      },
    ],
  },
  {
    id: "exec",
    set: "EXECUTIVE",
    scope: "ALL_BRANCHES",
    demo: "m1@shichida.demo",
    name: ["CEO / CO (Management)", "CEO / CO (စီမံခန့်ခွဲမှု)"],
    short: [
      "All branches; overview and approvals",
      "ဌာနခွဲအားလုံး — ခြုံငုံကြည့်ရှုခြင်း နှင့် အတည်ပြုခြင်း",
    ],
    day: [
      [
        "Use the branch picker at the top left to look at one branch or all.",
        "ဘယ်ဘက်အပေါ်ရှိ ဌာနခွဲရွေးချယ်မှုဖြင့် ဌာနခွဲတစ်ခု သို့မဟုတ် အားလုံးကို ကြည့်ပါ။",
      ],
      [
        "Check the dashboard and reports, then clear the approvals waiting for you.",
        "Dashboard နှင့် အစီရင်ခံစာများကို ကြည့်ပြီး သင့်ကို စောင့်နေသော အတည်ပြုချက်များကို ဆောင်ရွက်ပါ။",
      ],
    ],
    guides: [
      {
        title: [
          "Management view and approvals",
          "စီမံခန့်ခွဲမှု ကြည့်ရှုခြင်း နှင့် အတည်ပြုခြင်း",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "CEO and CO accounts are for overview: every page, dashboard, report and export across all branches. A small **View & approve** tag next to each page title reminds you of this.",
            "CEO နှင့် CO အကောင့်များသည် ခြုံငုံကြည့်ရှုရန် ဖြစ်သည် — ဌာနခွဲအားလုံး၏ စာမျက်နှာ၊ dashboard၊ အစီရင်ခံစာ နှင့် export အားလုံး။ စာမျက်နှာခေါင်းစဉ်တိုင်း၏ ဘေးတွင် **View & approve** ဟု ပြသည်။",
          ],
          [
            "You give the management approvals: progress reports (approve or send back), refund decisions, sales incentive statements, award decisions and class-time change decisions.",
            "စီမံခန့်ခွဲမှု အတည်ပြုချက်များကို သင်ပေးရသည် — တိုးတက်မှုအစီရင်ခံစာ (အတည်ပြု သို့မဟုတ် ပြန်ပို့)၊ ငွေပြန်အမ်း ဆုံးဖြတ်ချက်၊ အရောင်း incentive statement၊ ဆုချီးမြှင့်မှု ဆုံးဖြတ်ချက် နှင့် အတန်းချိန်ပြောင်းလဲမှု ဆုံးဖြတ်ချက်။",
          ],
          [
            "Leave is approved by Customer Service; on [[Leave & On hold]] the requests you can decide are under **Waiting for you**, and the ones Customer Service decides are under **Waiting for others**, for your information. You (with the Admin, by default) approve or reject **Special / Emergency** leave and On hold that Customer Service enters — they show in the Pending table with a Special badge.",
            "ခွင့်ကို Customer Service က အတည်ပြုသည် — [[Leave & On hold]] တွင် သင်ဆုံးဖြတ်နိုင်သည်များကို **Waiting for you** အောက်တွင်၊ Customer Service ဆုံးဖြတ်မည့်အရာများကို **Waiting for others** အောက်တွင် အသိပေးအဖြစ် ပြသည်။ Customer Service တင်သော **အထူး / အရေးပေါ်** ခွင့်နှင့် On hold ကို သင် (မူလအားဖြင့် Admin နှင့်အတူ) အတည်ပြု/ငြင်းပယ်သည် — Pending ဇယားတွင် Special badge ဖြင့် ပြသည်။",
          ],
          [
            "Data entry (inquiries, enrolment, attendance, fees, leave) is done by the branch team. Staff accounts, Roles & permissions and Settings are the **Admin**'s.",
            "ဒေတာထည့်သွင်းခြင်း (စုံစမ်းမှု၊ စာရင်းသွင်းခြင်း၊ တက်ရောက်မှု၊ ကြေးငွေ၊ ခွင့်) ကို ဌာနခွဲအဖွဲ့က လုပ်သည်။ Staff accounts၊ Roles & permissions နှင့် Settings သည် **Admin** ၏ တာဝန် ဖြစ်သည်။",
          ],
        ],
        callout: [
          "If a button says the change is made by the branch team or the Admin, ask them to make it.",
          "ပြောင်းလဲမှုကို ဌာနခွဲအဖွဲ့ သို့မဟုတ် Admin က လုပ်ရမည်ဟု ပြပါက ၎င်းတို့ကို လုပ်ခိုင်းပါ။",
        ],
        images: [],
      },
      {
        title: ["Management dashboard", "စီမံခန့်ခွဲမှု ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "**Today's tasks** at the top lists everything waiting for your decision across all branches — Special / Emergency leave and On hold, refund requests, sales incentive statements, award nominations, class-time changes and progress reports — with how many of each. Below it: enrolment against target, last month's retention and this month's revenue. Press a row to open the page and decide.",
            "အပေါ်ဆုံးရှိ **Today's tasks** တွင် ဌာနခွဲအားလုံးမှ သင့်ဆုံးဖြတ်ချက်ကို စောင့်နေသည်များ — အထူး / အရေးပေါ် ခွင့်နှင့် On hold၊ ငွေပြန်အမ်း တောင်းခံမှု၊ အရောင်း incentive statement၊ ဆုချီးမြှင့်ရန် အမည်စာရင်း၊ အတန်းချိန်ပြောင်းလဲမှု နှင့် တိုးတက်မှုအစီရင်ခံစာ — အရေအတွက်နှင့်တကွ ပြသည်။ အတန်းကို နှိပ်၍ စာမျက်နှာဖွင့်ပြီး ဆုံးဖြတ်ပါ။",
          ],
          [
            "Below are the four key figures (active students, new inquiries, renewal rate, revenue) and **More figures**. Pick Day / Month / Year and a date at the top right; it updates straight away.",
            "အောက်တွင် အဓိကကိန်းဂဏန်း လေးခု (လက်ရှိကျောင်းသား၊ စုံစမ်းမှုအသစ်၊ သက်တမ်းတိုးနှုန်း၊ ဝင်ငွေ) နှင့် **More figures** ကို ပြသည်။ ညာဘက်အပေါ်တွင် Day / Month / Year နှင့် ရက်စွဲကို ရွေးပါ — ချက်ချင်း ပြောင်းသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "exec-dashboard.jpg",
            caption: ["Management dashboard", "စီမံခန့်ခွဲမှု ပင်မစာမျက်နှာ"],
          },
        ],
      },
    ],
  },
  {
    id: "admin",
    set: "ADMINISTRATION",
    scope: "ALL_BRANCHES",
    demo: "admin@shichida.demo",
    name: ["Admin (system administrator)", "Admin (စနစ်စီမံသူ)"],
    short: [
      "Staff accounts, permissions, settings; full access",
      "ဝန်ထမ်းအကောင့်၊ ခွင့်ပြုချက်၊ ဆက်တင် — အပြည့်အဝ အသုံးပြုခွင့်",
    ],
    day: [
      [
        "Use the branch picker at the top left to look at one branch or all.",
        "ဘယ်ဘက်အပေါ်ရှိ ဌာနခွဲရွေးချယ်မှုဖြင့် ဌာနခွဲတစ်ခု သို့မဟုတ် အားလုံးကို ကြည့်ပါ။",
      ],
      [
        "Keep settings, the checklist and meeting checkpoints up to date.",
        "ဆက်တင်များ၊ စစ်ဆေးစာရင်း နှင့် တွေ့ဆုံပွဲ အမှတ်အသားများကို နောက်ဆုံးအခြေအနေအတိုင်း ထားပါ။",
      ],
    ],
    guides: [
      {
        title: ["The Admin role", "Admin ရာထူး"],
        isNew: true,
        phone: false,
        steps: [
          [
            "The Admin sets up the system: [[Staff accounts]], [[Roles & permissions]], branches and rooms, every [[Settings]] page, the rules & regulations, and lessons and curriculum. The Admin also has full access to every other page.",
            "Admin သည် စနစ်ကို စီစဉ်သည် — [[Staff accounts]]၊ [[Roles & permissions]]၊ ဌာနခွဲနှင့် အခန်းများ၊ [[Settings]] စာမျက်နှာအားလုံး၊ စည်းမျဉ်းများ နှင့် သင်ခန်းစာ/သင်ရိုးများ။ အခြားစာမျက်နှာအားလုံးကိုလည်း အပြည့်အဝ အသုံးပြုနိုင်သည်။",
          ],
          [
            "To make another Admin, create a staff account with the job title **Admin**. Importing the Employee List never makes Admins.",
            "Admin နောက်တစ်ဦး ဖွင့်ရန် ရာထူး **Admin** ဖြင့် ဝန်ထမ်းအကောင့် ဖွင့်ပါ။ Employee List import ဖြင့် Admin မဖွင့်ပါ။",
          ],
          [
            "When someone forgets their password, open [[Staff accounts]] and reset it; they can then change it themselves on their account page.",
            "စကားဝှက်မေ့သူရှိပါက [[Staff accounts]] တွင် ပြန်သတ်မှတ်ပေးပါ — ထို့နောက် ၎င်းတို့၏ အကောင့်စာမျက်နှာတွင် ကိုယ်တိုင် ပြောင်းနိုင်သည်။",
          ],
          [
            "CEO and CO are management accounts: they view everything and give approvals, but don't enter data or change settings.",
            "CEO နှင့် CO သည် စီမံခန့်ခွဲမှု အကောင့်များဖြစ်သည် — အားလုံးကို ကြည့်ရှုပြီး အတည်ပြုချက်ပေးသော်လည်း ဒေတာထည့်ခြင်း၊ ဆက်တင်ပြောင်းခြင်း မလုပ်ပါ။",
          ],
          [
            "**Leave types**: in [[Settings]] → Leave types, create a type (e.g. Exam leave) and set — whether Customer Service approves it, the make-up (a make-up class after the package ends, in the same class / no make-up — the class counts as used), how many times per package (by package size — Leave: 3-month 1, 6-month 2, 1-year 4) or per term, what happens past the limit (refuse = Absent, or warn = no make-up), notice hours, whether proof must be uploaded, and whether parents can request it (off: only staff with Leave create or approve access enter it). Turn on **Counts toward the Leave allowance** so a type shares Leave's one allowance instead of adding its own. Switch a type off instead of deleting it; changes apply to new requests, each request keeps the rules it was sent under, and every change (old → new) is in the Audit log.",
            "**Leave types** — [[Settings]] → Leave types တွင် အမျိုးအစား (ဥပမာ စာမေးပွဲခွင့်) ဖွင့်ပြီး သတ်မှတ်ပါ — Customer Service အတည်ပြုရမလား၊ make-up (package ပြီးဆုံးပြီးနောက် တူညီသောအတန်းတွင် အစားထိုးအတန်း / make-up မရှိ — အတန်းကို သုံးပြီးဟု တွက်သည်)၊ သင်တန်း သို့မဟုတ် term တစ်ခုလျှင် အကြိမ်ရေ၊ limit ကျော်ပါက (ငြင်း = Absent၊ သတိပေး = make-up မရ)၊ ကြိုတင်အကြောင်းကြားချိန်၊ အထောက်အထား လိုမလို၊ မိဘက app တွင် တောင်းနိုင်မလား (ပိတ်ထားပါက Leave create / approve ခွင့်ရှိသော ဝန်ထမ်းများသာ ထည့်နိုင်သည်)။ **Counts toward the Leave allowance** ဖွင့်ထားပါက ထိုအမျိုးအစားသည် ခွင့်၏ အကြိမ်ရေကို မျှသုံးသည် — သီးခြား limit မထပ်ပေးပါ။ အမျိုးအစားကို ဖျက်မည့်အစား ပိတ်ပါ — ပြောင်းလဲမှုများသည် တောင်းခံမှုအသစ်များတွင်သာ သက်ရောက်ပြီး ပြောင်းလဲမှုတိုင်းကို Audit log တွင် မှတ်ထားသည်။",
          ],
          [
            "**Special / Emergency approvals**: Special / Emergency leave and On hold entered by Customer Service wait in [[Leave & On hold]] → Pending for you, the CEO and the CO by default — open one and Approve or Reject. To change who decides, open [[Settings]] → [[Business rules]] → **Who approves Special / Emergency leave and On hold** → Edit and tick the roles (CEO, CO, Admin, Center Manager). Customer Service can never be picked: they enter the case, someone else decides it. Each change is in the Audit log.",
            "**အထူး / အရေးပေါ် အတည်ပြုချက်** — Customer Service တင်သော အထူး / အရေးပေါ် ခွင့်နှင့် On hold များသည် [[Leave & On hold]] → Pending တွင် သင်၊ CEO နှင့် CO (မူလ) အတွက် စောင့်နေသည် — ဖွင့်ပြီး Approve သို့မဟုတ် Reject နှိပ်ပါ။ ဆုံးဖြတ်သူကို ပြောင်းရန် [[Settings]] → [[Business rules]] → **Who approves Special / Emergency leave and On hold** → Edit တွင် ရာထူးများ (CEO၊ CO၊ Admin၊ Center Manager) ကို အမှန်ခြစ်ပါ။ Customer Service ကို ရွေး၍မရပါ — ၎င်းတို့က တင်ပြပြီး အခြားသူက ဆုံးဖြတ်သည်။ ပြောင်းလဲမှုတိုင်းကို Audit log တွင် မှတ်ထားသည်။",
          ],
          [
            "On hold allowances are in [[Settings]] → [[Business rules]]: **On hold allowance — 12-class (3-month) package (days)** and one per package size (30 / 60 / 60 / 90 / 90 days by default).",
            "On hold ခွင့်ပြုရက်များကို [[Settings]] → [[Business rules]] တွင် ပြင်နိုင်သည် — **On hold allowance — 12-class (3-month) package (days)** နှင့် Package အရွယ်အစားတစ်ခုစီအတွက် (မူလ ၃၀ / ၆၀ / ၆၀ / ၉၀ / ၉၀ ရက်)။",
          ],
          [
            "When the leave or On hold rules change, publish a new version on the Rules & regulations page. It takes effect after the notice period (30 days) and parents are asked to acknowledge it.",
            "ခွင့် သို့မဟုတ် On hold စည်းမျဉ်းများ ပြောင်းလဲပါက Rules & regulations စာမျက်နှာတွင် ဗားရှင်းအသစ် ထုတ်ပြန်ပါ။ အသိပေးကာလ (ရက် ၃၀) ပြီးမှ အကျိုးသက်ရောက်ပြီး မိဘများကို အသိအမှတ်ပြုရန် တောင်းမည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "admin-leave-types.jpg",
            caption: ["Settings → Leave types", "ဆက်တင် → ခွင့်အမျိုးအစားများ"],
          },
          {
            file: "admin-leave-type-form.jpg",
            caption: [
              "Editing a leave type — Counts toward the Leave allowance",
              "ခွင့်အမျိုးအစား ပြင်ခြင်း — ခွင့်၏ အကြိမ်ရေကို မျှသုံးခြင်း",
            ],
          },
        ],
      },
      {
        title: [
          "Instructor task deadlines",
          "ဆရာများ၏ လုပ်ငန်း နောက်ဆုံးရက်များ",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "In [[Settings]] → [[Daily checklist & parent meetings]], [[Instructor task deadlines]] sets how many days instructors have to share a report, self-rate an evaluation and acknowledge a result or observation.",
            "[[Settings]] → [[Daily checklist & parent meetings]] ရှိ [[Instructor task deadlines]] တွင် အစီရင်ခံစာမျှဝေရန်၊ အကဲဖြတ်ချက်ကို ကိုယ်တိုင်အဆင့်သတ်မှတ်ရန် နှင့် ရလဒ်/လေ့လာချက်ကို အသိအမှတ်ပြုရန် ရက်အရေအတွက် သတ်မှတ်သည်။",
          ],
          [
            "Tasks past these limits show as overdue on the instructor dashboard.",
            "ဤရက်ကျော်လွန်သော လုပ်ငန်းများကို ဆရာ၏ dashboard တွင် ရက်လွန်အဖြစ် ပြမည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "flow-task-deadlines.jpg",
            caption: [
              "Instructor task deadlines",
              "ဆရာ လုပ်ငန်း သတ်မှတ်ရက်များ",
            ],
          },
        ],
      },
      {
        title: [
          "Daily checklist & parent meetings settings",
          "နေ့စဉ်စစ်ဆေးစာရင်း နှင့် မိဘတွေ့ဆုံပွဲ ဆက်တင်",
        ],
        isNew: true,
        phone: false,
        steps: [
          [
            "Open [[Settings]] → [[Daily checklist & parent meetings]].",
            "[[Settings]] → [[Daily checklist & parent meetings]] ကိုဖွင့်ပါ။",
          ],
          [
            "Checkpoints: switch the Session 4 meeting or the Session 11–12 discussion on or off, change the session and the days until due. Turning one off keeps its history.",
            "အမှတ်အသားများ — အကြိမ် ၄ တွေ့ဆုံပွဲ သို့မဟုတ် အကြိမ် ၁၁–၁၂ ဆွေးနွေးမှုကို ဖွင့်/ပိတ်ပြီး အကြိမ် နှင့် ပြုလုပ်ရမည့်ရက်ကို ပြောင်းနိုင်သည်။ ပိတ်လိုက်သော်လည်း မှတ်တမ်းဟောင်းများ ကျန်ရှိသည်။",
          ],
          [
            "Checklist items: edit the English and Myanmar text, the answer type and Required; switch an item off to stop asking it.",
            "စစ်ဆေးချက်များ — အင်္ဂလိပ်/မြန်မာ စာသား၊ အဖြေပုံစံ နှင့် Required ကို ပြင်နိုင်ပြီး မမေးလိုသော အချက်ကို ပိတ်နိုင်သည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "exec-settings.jpg",
            caption: [
              "Daily checklist & parent meetings settings",
              "စစ်ဆေးစာရင်း နှင့် တွေ့ဆုံပွဲ ဆက်တင်",
            ],
          },
        ],
      },
      {
        title: ["Roles & permissions", "ရာထူး နှင့် ခွင့်ပြုချက်များ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "[[Roles]] lists every role with a one-line description, the job titles that use it, which records it sees and how many staff have it.",
            "[[Roles]] တွင် role တိုင်းကို ရှင်းလင်းချက်တစ်ကြောင်း၊ အသုံးပြုသော အလုပ်ရာထူးများ၊ မြင်ရသော မှတ်တမ်းများ နှင့် ဝန်ထမ်းအရေအတွက်တို့ဖြင့် ပြသည်။",
          ],
          [
            "Press [[Edit]] on a role. Areas are grouped like the menu. For each, pick **No access**, **View only**, **View & approve**, **Can edit** or **Can edit & approve**. **Settings** is folded away — usually Admin only.",
            "Role တစ်ခုတွင် [[Edit]] ကို နှိပ်ပါ။ နယ်ပယ်များကို မီနူးအတိုင်း အုပ်စုဖွဲ့ထားသည်။ တစ်ခုချင်းအတွက် **No access**၊ **View only**၊ **View & approve**၊ **Can edit** သို့မဟုတ် **Can edit & approve** ကို ရွေးပါ။ **Settings** ကို ခေါက်ထားသည် — များသောအားဖြင့် Admin သာ။",
          ],
          [
            "Press [[Review changes]]: the app lists every change before you save. Each save, and each [[Reset to default]], is written to the Audit log.",
            "[[Review changes]] ကို နှိပ်ပါ — မသိမ်းမီ ပြောင်းလဲမှုတိုင်းကို ပြသည်။ သိမ်းခြင်းနှင့် [[Reset to default]] တိုင်းကို Audit log တွင် မှတ်တမ်းတင်သည်။",
          ],
          [
            "[[Compare roles]] shows every role side by side: ✓ view, ✎ edit, ★ approve.",
            "[[Compare roles]] တွင် role အားလုံးကို ဘေးချင်းယှဉ် ပြသည် — ✓ ကြည့်၊ ✎ ပြင်၊ ★ အတည်ပြု။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "exec-permissions.jpg",
            caption: ["Roles & permissions", "ရာထူး နှင့် ခွင့်ပြုချက်များ"],
          },
        ],
      },
      {
        title: ["Business rules", "လုပ်ငန်းစည်းမျဉ်းများ"],
        isNew: true,
        phone: false,
        steps: [
          [
            "[[Settings]] → [[Business rules]] lists every rule head office can change, grouped by topic (Leave, On hold and package expiry; Classes and attendance; Fees, payments and renewal; and so on).",
            "[[Settings]] → [[Business rules]] တွင် ရုံးချုပ်က ပြင်နိုင်သော စည်းမျဉ်းအားလုံးကို ခေါင်းစဉ်အလိုက် (ခွင့်၊ On hold နှင့် Package သက်တမ်း၊ အတန်းနှင့် တက်ရောက်မှု၊ ကြေးငွေ၊ ငွေပေးချေမှု နှင့် သက်တမ်းတိုး စသည်) ပြသည်။",
          ],
          [
            "Type in the search box to find a rule (e.g. notice, On hold, fee). Press [[Edit]] on a row to change it; every change is in the Audit log.",
            "စည်းမျဉ်းရှာရန် ရှာဖွေရေးအကွက်တွင် ရိုက်ပါ (ဥပမာ notice၊ On hold၊ fee)။ ပြင်ရန် [[Edit]] ကို နှိပ်ပါ — ပြောင်းလဲမှုတိုင်းကို Audit log တွင် မှတ်ထားသည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "exec-admin.jpg",
            caption: ["Business rules", "လုပ်ငန်းစည်းမျဉ်းများ"],
          },
        ],
      },
      {
        title: ["Staff accounts", "ဝန်ထမ်းအကောင့်များ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Create staff, set job title, branch and password; import a staff list.",
            "ဝန်ထမ်းအသစ်ဖွင့်၊ ရာထူး၊ ဌာနခွဲ နှင့် စကားဝှက် သတ်မှတ်၊ ဝန်ထမ်းစာရင်း import လုပ်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "exec-users.jpg",
            caption: ["Staff accounts", "ဝန်ထမ်းအကောင့်များ"],
          },
        ],
      },
    ],
  },
  {
    id: "parent",
    set: "PARENT_PORTAL",
    scope: "OWN_CHILDREN",
    demo: "p1@shichida.demo",
    name: ["Parent", "မိဘ"],
    short: [
      "Parent app: child's schedule, attendance, reports, leave",
      "မိဘ app — ကလေး၏ အချိန်ဇယား၊ တက်ရောက်မှု၊ အစီရင်ခံစာ၊ ခွင့်",
    ],
    day: [
      [
        "Check the next class and any notices on the home page.",
        "ပင်မစာမျက်နှာတွင် နောက်အတန်း နှင့် အသိပေးချက်များကို ကြည့်ပါ။",
      ],
      [
        "Ask for leave before class; read shared progress reports.",
        "အတန်းမစမီ ခွင့်တောင်းပါ၊ မျှဝေထားသော တိုးတက်မှုအစီရင်ခံစာများကို ဖတ်ပါ။",
      ],
    ],
    guides: [
      {
        title: ["Parent home", "မိဘ ပင်မစာမျက်နှာ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Your children, next classes, points and notices.",
            "သင့်ကလေးများ၊ နောက်အတန်းများ၊ အမှတ် နှင့် အသိပေးချက်များ။",
          ],
          [
            "With more than one child, tap a child's name at the top to see their classes, progress and attendance — one child at a time.",
            "ကလေးတစ်ဦးထက်ပိုပါက အပေါ်ရှိ ကလေးအမည်ကို နှိပ်၍ ၎င်း၏ အတန်း၊ တိုးတက်မှု နှင့် တက်ရောက်မှုကို တစ်ဦးချင်း ကြည့်ပါ။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "parent-dashboard.jpg",
            caption: ["Parent home", "မိဘ ပင်မစာမျက်နှာ"],
          },
        ],
      },
      {
        title: ["Progress reports", "တိုးတက်မှုအစီရင်ခံစာများ"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Reports appear here once the HI has approved them and the teacher has discussed them with you.",
            "HI အတည်ပြုပြီး ဆရာနှင့် ဆွေးနွေးပြီးသော အစီရင်ခံစာများ ဤနေရာတွင် ပေါ်မည်။",
          ],
          [
            "Parent-Teacher Meeting notes are internal to the school and are not shown here.",
            "မိဘ-ဆရာ တွေ့ဆုံမှုမှတ်တမ်းများသည် ကျောင်းအတွင်းသုံးဖြစ်၍ ဤနေရာတွင် မပြပါ။",
          ],
          [
            "DA test results appear once the Head Instructor has approved them.",
            "DA test ရလဒ်များသည် Head Instructor အတည်ပြုပြီးမှ ပေါ်မည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "parent-reports.jpg",
            caption: ["Progress reports", "တိုးတက်မှုအစီရင်ခံစာများ"],
          },
        ],
      },
      {
        title: ["Leave", "ခွင့်"],
        isNew: false,
        phone: false,
        steps: [
          [
            "Choose the leave type and the class. The form shows whether it needs approval, its make-up, how many are left and how many hours before class to tell us. A type that needs proof (e.g. a medical certificate) takes a photo or PDF.",
            "ခွင့်အမျိုးအစားနှင့် အတန်းကို ရွေးပါ။ ဖောင်တွင် အတည်ပြုချက် လိုမလို၊ make-up၊ ကျန်ရှိသော အကြိမ်ရေ နှင့် အတန်းမစမီ ဘယ်နှနာရီ ကြိုတင်အကြောင်းကြားရမည်ကို ပြသည်။ အထောက်အထား လိုသော အမျိုးအစား (ဥပမာ ဆေးစာ) အတွက် ဓာတ်ပုံ သို့မဟုတ် PDF တင်ပါ။",
          ],
          [
            "Request On hold with a start date and a last day. The form shows your package's allowance (3-month 30 days, 6-month 60, 1-year 90) and how many days are left; days past it are deducted from your paid classes. Customer Service confirms the request.",
            "On hold ကို စတင်ရက်နှင့် နောက်ဆုံးရက်ဖြင့် တောင်းပါ။ ဖောင်တွင် Package ၏ ခွင့်ပြုရက် (၃ လ ရက် ၃၀၊ ၆ လ ရက် ၆၀၊ ၁ နှစ် ရက် ၉၀) နှင့် ကျန်ရက်ကို ပြသည်။ ကျော်သောရက်များကို ပေးချေပြီးအတန်းများမှ နုတ်ပါမည်။ Customer Service က အတည်ပြုပေးပါမည်။",
          ],
        ],
        callout: null,
        images: [
          {
            file: "parent-leave-form.jpg",
            caption: [
              "Request leave — the type's rules",
              "ခွင့်တောင်းခြင်း — အမျိုးအစား၏ စည်းကမ်းများ",
            ],
          },
          {
            file: "parent-leave.jpg",
            caption: ["Leave", "ခွင့်"],
          },
        ],
      },
    ],
  },
]
