// Instructor development (training timeline, star evaluations, observations, tests).
// Each text is [English, Myanmar]; **bold** and [[On-screen label]] are formatted.
import type { GuideModule, GuideSection } from "./content"

export const DEV_MODULES: Record<string, GuideModule> = {
  instructorProfile: {
    path: "/teachers → Timeline & evaluations",
    name: ["Instructors & timeline", "ဆရာများ နှင့် အချိန်ဇယား"],
    desc: [
      "Join date, stage (training / probation / passed), star level, monthly targets and probation outcome.",
      "စတင်ဝင်ရောက်သည့်ရက်၊ အဆင့် (သင်တန်း / အစမ်းခန့် / အောင်မြင်)၊ ကြယ်အဆင့်၊ လစဉ်ပစ်မှတ် နှင့် အစမ်းခန့်ရလဒ်။",
    ],
    isNew: true,
  },
  starEvaluation: {
    path: "/star-evaluations",
    name: ["Star evaluations", "ကြယ်အဆင့် အကဲဖြတ်ချက်များ"],
    desc: [
      "★ / ★★ / ★★★ Performance Evaluation: self-rating, the HI's rating, % of A against the target.",
      "★ / ★★ / ★★★ စွမ်းဆောင်ရည် အကဲဖြတ်ချက် — ကိုယ်တိုင်အဆင့်ပေး၊ HI အဆင့်ပေး၊ ပစ်မှတ်နှင့် A ရာခိုင်နှုန်း နှိုင်းယှဉ်။",
    ],
    isNew: true,
  },
  surpriseObservation: {
    path: "/observations",
    name: ["Lesson observations", "သင်ခန်းစာ ကြည့်ရှုစစ်ဆေးမှုများ"],
    desc: [
      "Monthly surprise observation scored 1–5, shared with the instructor to acknowledge.",
      "လစဉ် ကြိုတင်မအသိပေးဘဲ ကြည့်ရှုစစ်ဆေးမှု — ၁ မှ ၅ အမှတ်ပေးပြီး ဆရာထံ မျှဝေကာ အသိအမှတ်ပြုစေသည်။",
    ],
    isNew: true,
  },
  standardizedTests: {
    path: "/standardized-tests",
    name: ["Standardized tests", "စံသတ်မှတ်စာမေးပွဲများ"],
    desc: [
      "The year's instructor tests and competitions: date held and each instructor's result.",
      "နှစ်စဉ် ဆရာများ၏ စာမေးပွဲနှင့် ပြိုင်ပွဲများ — ကျင်းပသည့်ရက် နှင့် ဆရာတစ်ဦးချင်း၏ ရလဒ်။",
    ],
    isNew: true,
  },
  evaluationSettings: {
    path: "/admin/evaluation-settings",
    name: ["Evaluation forms & targets", "အကဲဖြတ်ပုံစံ နှင့် ပစ်မှတ်များ"],
    desc: [
      "Edit the star forms, observation form, monthly targets, bands and next year's test list.",
      "ကြယ်အဆင့်ပုံစံ၊ ကြည့်ရှုစစ်ဆေးမှုပုံစံ၊ လစဉ်ပစ်မှတ်၊ အဆင့်သတ်မှတ်ချက် နှင့် နောက်နှစ် စာမေးပွဲစာရင်း ကို ပြင်ဆင်ရန်။",
    ],
    isNew: true,
  },
}

const timeline: GuideSection = {
  title: ["Your training timeline", "သင်၏ သင်တန်းကာလ အချိန်ဇယား"],
  isNew: true,
  phone: false,
  steps: [
    [
      'Months count from your join date: months 1–2 are the 8-week training, 3–5 probation. After that the timeline shows "Probation ended — outcome pending" until the HI records the outcome and the Center Manager approves it.',
      'လများကို စတင်ဝင်ရောက်သည့်ရက်မှ ရေတွက်သည် — လ ၁–၂ သင်တန်း (၈ ပတ်)၊ ၃–၅ အစမ်းခန့်။ ထို့နောက် HI က ရလဒ်မှတ်ပြီး စင်တာမန်နေဂျာ အတည်ပြုသည်အထိ "Probation ended — outcome pending" ဟု ပြမည်။',
    ],
    [
      "Each month shows its target, e.g. **★ ≥ 50% A** in month 2, and the evaluation result: Met or Not met.",
      "လတိုင်းတွင် ပစ်မှတ် (ဥပမာ လ ၂ တွင် **★ ≥ 50% A**) နှင့် အကဲဖြတ်ရလဒ် — Met သို့မဟုတ် Not met ကို ပြသည်။",
    ],
    [
      "If your probation is **Extended**, a monthly evaluation keeps opening each month against the last month's target until the next outcome is recorded.",
      "အစမ်းခန့်ကာလကို **Extended** (တိုးချဲ့) ဟု သတ်မှတ်ပါက နောက်ရလဒ် မှတ်သည်အထိ နောက်ဆုံးလ၏ ပစ်မှတ်ဖြင့် လစဉ် အကဲဖြတ်ချက် ဆက်ဖွင့်ပေးမည်။",
    ],
  ],
  callout: null,
  images: [
    {
      file: "dev-timeline.jpg",
      caption: ["Month-by-month timeline", "လအလိုက် အချိန်ဇယား"],
    },
  ],
}

export const DEV_GUIDES: Record<string, GuideSection[]> = {
  instructor: [
    timeline,
    {
      title: [
        "Star evaluation — rate yourself",
        "ကြယ်အဆင့် အကဲဖြတ်ချက် — ကိုယ်တိုင်အဆင့်ပေးခြင်း",
      ],
      isNew: true,
      phone: true,
      steps: [
        [
          "In months 2–8 an evaluation opens each month — one for every month with a target (later, ★★★ in June and December). You get a notification, and the [[Evaluations & observations]] tile on your dashboard counts what is waiting for you.",
          "လ ၂–၈ တွင် ပစ်မှတ်ရှိသော လတိုင်း အကဲဖြတ်ချက်တစ်ခု ဖွင့်ပေးမည် (နောက်ပိုင်း ★★★ ကို ဇွန်နှင့် ဒီဇင်ဘာတွင်)။ အသိပေးချက် ရရှိမည်ဖြစ်ပြီး Dashboard ရှိ [[Evaluations & observations]] အကွက်တွင် သင်လုပ်ရန်ကျန်သည်များကို ရေတွက်ပြသည်။",
        ],
        [
          "Open it from [[Star evaluations]] or your dashboard. Rate yourself A, B or C on each item; open “What A looks like” for the criteria.",
          "[[Star evaluations]] သို့မဟုတ် Dashboard မှ ဖွင့်ပါ။ အချက်တိုင်းကို A, B သို့မဟုတ် C ပေးပါ၊ စံနှုန်းကို “What A looks like” တွင် ကြည့်ပါ။",
        ],
        [
          "[[Save]] to continue later; [[Submit self-evaluation]] when done. The HI's ratings appear after they submit.",
          "နောက်မှဆက်ရန် [[Save]]၊ ပြီးလျှင် [[Submit self-evaluation]] ကိုနှိပ်ပါ။ HI ၏ အဆင့်များသည် HI တင်သွင်းပြီးမှ ပေါ်မည်။",
        ],
        [
          "Read the result (% of A, Met / Not met) and press [[Acknowledge]], with a comment if you like.",
          "ရလဒ် (A ရာခိုင်နှုန်း၊ Met / Not met) ကိုဖတ်ပြီး [[Acknowledge]] ကိုနှိပ်ပါ၊ လိုလျှင် မှတ်ချက်ရေးနိုင်သည်။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "dev-eval-instructor-390.jpg",
          caption: [
            "Self-rating on a phone",
            "ဖုန်းဖြင့် ကိုယ်တိုင်အဆင့်ပေးခြင်း",
          ],
        },
      ],
    },
    {
      title: [
        "Lesson observations and tests",
        "သင်ခန်းစာ ကြည့်ရှုစစ်ဆေးမှု နှင့် စာမေးပွဲများ",
      ],
      isNew: true,
      phone: false,
      steps: [
        [
          "Your HI observes a lesson without notice. You see the observation only after it is shared; then read it and press [[Acknowledge]].",
          "HI က ကြိုတင်မအသိပေးဘဲ သင်ခန်းစာကို ကြည့်ရှုမည်။ မျှဝေပြီးမှသာ သင်မြင်ရမည်၊ ဖတ်ပြီး [[Acknowledge]] ကိုနှိပ်ပါ။",
        ],
        [
          "[[Standardized tests]] shows the year's tests and your own results.",
          "[[Standardized tests]] တွင် နှစ်စဉ်စာမေးပွဲများ နှင့် သင့်ရလဒ်များကို ပြသည်။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "dev-tests.jpg",
          caption: [
            "Standardized tests calendar",
            "စံသတ်မှတ်စာမေးပွဲ ပြက္ခဒိန်",
          ],
        },
      ],
    },
  ],
  hi: [
    {
      title: [
        "Instructors, timeline and probation",
        "ဆရာများ၊ အချိန်ဇယား နှင့် အစမ်းခန့်",
      ],
      isNew: true,
      phone: false,
      steps: [
        [
          "[[Instructors]] lists your branch: stage, star level, this month's target and the latest result. **Behind target** flags probation instructors who missed a target.",
          "[[Instructors]] တွင် ဌာနခွဲဆရာများ — အဆင့်၊ ကြယ်အဆင့်၊ ယခုလ ပစ်မှတ် နှင့် နောက်ဆုံးရလဒ်။ ပစ်မှတ်မမီသော အစမ်းခန့်ဆရာများကို **Behind target** ဖြင့် ပြသည်။",
        ],
        [
          "Open an instructor and choose the [[Timeline & evaluations]] tab to see each month. Use [[Open the evaluation due]], [[Open ★★★]] or [[Observe a lesson]].",
          "ဆရာတစ်ဦးကိုဖွင့်ပြီး [[Timeline & evaluations]] tab တွင် လအလိုက် ကြည့်ပါ။ [[Open the evaluation due]]၊ [[Open ★★★]] သို့မဟုတ် [[Observe a lesson]] ကို သုံးပါ။",
        ],
        [
          "When probation has ended, record the outcome (Passed / Extended / Not passed). The Center Manager approves it. The outcome can't be recorded earlier, or without a join date.",
          "အစမ်းခန့်ကာလ ပြီးဆုံးပြီးမှ ရလဒ် (Passed / Extended / Not passed) ကို မှတ်ပါ။ စင်တာမန်နေဂျာက အတည်ပြုမည်။ မပြီးမီ သို့မဟုတ် စတင်ရက် မရှိဘဲ မှတ်၍မရပါ။",
        ],
        [
          "**Extended**: once approved, monthly evaluations continue each month until you record the next outcome.",
          "**Extended** — အတည်ပြုပြီးနောက် နောက်ရလဒ် မှတ်သည်အထိ လစဉ် အကဲဖြတ်ချက်များ ဆက်ဖွင့်မည်။",
        ],
        [
          "You are notified when the instructor acknowledges an evaluation.",
          "ဆရာက အကဲဖြတ်ချက်ကို Acknowledge လုပ်သည့်အခါ သင့်ထံ အသိပေးမည်။",
        ],
        [
          "Your dashboard shows [[Star evaluations open]], [[No observation this month]] and an [[Instructor development]] list of who is behind target.",
          "Dashboard တွင် [[Star evaluations open]]၊ [[No observation this month]] နှင့် ပစ်မှတ်မမီသူများကို ပြသော [[Instructor development]] စာရင်း ပါဝင်သည်။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "dev-timeline.jpg",
          caption: ["Instructor timeline", "ဆရာ၏ အချိန်ဇယား"],
        },
      ],
    },
    {
      title: [
        "Complete a star evaluation",
        "ကြယ်အဆင့် အကဲဖြတ်ချက် ပြီးစီးအောင်လုပ်ခြင်း",
      ],
      isNew: true,
      phone: false,
      steps: [
        [
          "The instructor's self-ratings show beside your column. Give every item A, B or C, with details where useful.",
          "ဆရာ၏ ကိုယ်တိုင်အဆင့်များကို သင့်ကော်လံဘေးတွင် ပြသည်။ အချက်တိုင်းကို A, B, C ပေးပါ၊ လိုအပ်လျှင် အသေးစိတ်ရေးပါ။",
        ],
        [
          "★★★ Letters ① and Numbers ①: enter students showing results and students taught — 70% and above is A, 40% B, below C. To override the grade, write a reason.",
          "★★★ Letters ① နှင့် Numbers ① — ရလဒ်ပြသော ကျောင်းသား နှင့် သင်ကြားသော ကျောင်းသား အရေအတွက်ကို ထည့်ပါ — 70% နှင့်အထက် A၊ 40% B၊ ထို့အောက် C။ အဆင့်ကို ပြောင်းလိုလျှင် အကြောင်းပြချက် ရေးရမည်။",
        ],
        [
          "[[Submit evaluation]] calculates % of A against the target and shows Met or Not met. Missing ratings block it.",
          "[[Submit evaluation]] သည် ပစ်မှတ်နှင့် A ရာခိုင်နှုန်းကို တွက်ပြီး Met / Not met ပြသည်။ အဆင့်ကျန်ပါက တင်၍မရပါ။",
        ],
        [
          "[[Print / PDF]] gives the branded form.",
          "[[Print / PDF]] ဖြင့် ပုံစံအပြည့်ကို ထုတ်နိုင်သည်။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "dev-eval-hi.jpg",
          caption: [
            "Self and superior columns",
            "ကိုယ်တိုင် နှင့် အထက်လူကြီး ကော်လံများ",
          ],
        },
      ],
    },
    {
      title: [
        "Surprise lesson observation",
        "ကြိုတင်မအသိပေးဘဲ သင်ခန်းစာ ကြည့်ရှုခြင်း",
      ],
      isNew: true,
      phone: false,
      steps: [
        [
          "[[Lesson observations]] lists instructors with **no observation this month**. Press [[Observe]], pick the class and session (the lesson code fills in).",
          "[[Lesson observations]] တွင် **ယခုလ မကြည့်ရှုရသေးသော** ဆရာများကို ပြသည်။ [[Observe]] ကိုနှိပ်၍ အတန်းနှင့် အကြိမ်ကို ရွေးပါ (သင်ခန်းစာကုဒ် အလိုအလျောက်ဖြည့်သည်)။",
        ],
        [
          "Score each item 1–5. P3.10 “Follows Daily Checklists” shows the instructor's checklist completion for the month.",
          "အချက်တိုင်းကို ၁–၅ အမှတ်ပေးပါ။ P3.10 “Follows Daily Checklists” တွင် ထိုလ၏ ဆရာ့ စစ်ဆေးစာရင်း ပြီးစီးမှုကို ပြသည်။",
        ],
        [
          "Write strengths, areas for improvement, action plan and a follow-up date — you get a reminder that day.",
          "အားသာချက်၊ တိုးတက်ရန်အချက်၊ လုပ်ဆောင်ချက်အစီအစဉ် နှင့် နောက်ဆက်တွဲရက် ရေးပါ — ထိုနေ့တွင် သတိပေးချက် ရမည်။",
        ],
        [
          "The instructor sees nothing until you press [[Share with instructor]]; they then acknowledge it.",
          "[[Share with instructor]] မနှိပ်မချင်း ဆရာ မမြင်ရပါ၊ မျှဝေပြီးနောက် ဆရာက အသိအမှတ်ပြုမည်။",
        ],
      ],
      callout: [
        "Totals use the real number of items (Part 1 currently has 7), so the maximum is 135 until the missing items are added.",
        "စုစုပေါင်းကို အချက်အရေအတွက်အမှန်ဖြင့် တွက်သည် (အပိုင်း ၁ တွင် လောလောဆယ် ၇ ချက်) — ကျန်အချက်များ ထည့်သည်အထိ အများဆုံး ၁၃၅ ဖြစ်သည်။",
      ],
      images: [
        {
          file: "dev-observation-hi.jpg",
          caption: [
            "Scoring an observation",
            "ကြည့်ရှုစစ်ဆေးမှု အမှတ်ပေးခြင်း",
          ],
        },
      ],
    },
    {
      title: ["Standardized tests", "စံသတ်မှတ်စာမေးပွဲများ"],
      isNew: true,
      phone: false,
      steps: [
        [
          "Open a test, press [[Record]], set the date held and each instructor's score and pass / fail.",
          "စာမေးပွဲတစ်ခုကိုဖွင့်၍ [[Record]] ကိုနှိပ်ပါ၊ ကျင်းပသည့်ရက် နှင့် ဆရာတစ်ဦးချင်း၏ အမှတ်၊ အောင်/ကျ ကို ထည့်ပါ။",
        ],
        [
          "The date held you record is for **your branch only** — each branch keeps its own. Head office sets the general date, shown to branches that haven't recorded one.",
          "သင်မှတ်သော ကျင်းပရက်သည် **သင့်ဌာနခွဲအတွက်သာ** ဖြစ်သည် — ဌာနခွဲတိုင်း ကိုယ်ပိုင်ရက် ရှိသည်။ ရုံးချုပ်က ယေဘုယျရက်ကို သတ်မှတ်ပြီး ရက်မမှတ်ရသေးသော ဌာနခွဲများတွင် ၎င်းကို ပြသည်။",
        ],
        [
          "Surprise Lesson Observation and the Star 3 evaluation have nothing to record here: they show the observations and ★★★ evaluations already on file for those months, with links.",
          "Surprise Lesson Observation နှင့် Star 3 အကဲဖြတ်ချက်အတွက် ဤနေရာတွင် မှတ်ရန်မလိုပါ — ထိုလများအတွက် မှတ်ပြီးသား ကြည့်ရှုမှုများ နှင့် ★★★ အကဲဖြတ်ချက်များကို လင့်ခ်ဖြင့် ပြသည်။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "dev-tests.jpg",
          caption: ["Tests calendar", "စာမေးပွဲ ပြက္ခဒိန်"],
        },
      ],
    },
  ],
  cm: [
    {
      title: [
        "Instructor development roll-up",
        "ဆရာဖွံ့ဖြိုးတိုးတက်မှု အနှစ်ချုပ်",
      ],
      isNew: true,
      phone: false,
      steps: [
        [
          "Your dashboard lists probation instructors behind target, open evaluations and instructors not observed this month.",
          "Dashboard တွင် ပစ်မှတ်မမီသော အစမ်းခန့်ဆရာများ၊ ဖွင့်ထားသော အကဲဖြတ်ချက်များ နှင့် ယခုလ မကြည့်ရှုရသေးသော ဆရာများကို ပြသည်။",
        ],
        [
          "On an instructor's [[Timeline & evaluations]] tab you can edit the join date, assigned HI and star level, and [[Approve outcome]] when the HI records a probation result. Setting a join date opens this month's evaluation straight away. On [[Instructors]], [[Assign HI]] marks an instructor with an open evaluation and no HI, and [[Show]] → [[Join date missing]] lists those still without a join date.",
          "ဆရာ၏ အချိန်ဇယားတွင် စတင်ရက်၊ တာဝန်ခံ HI နှင့် ကြယ်အဆင့်ကို ပြင်နိုင်ပြီး HI က အစမ်းခန့်ရလဒ် မှတ်ပါက [[Approve outcome]] ကိုနှိပ်ပါ။",
        ],
        [
          "Record standardized test dates and results for the branch, like the HI. The date held you record applies to your branch only.",
          "HI ကဲ့သို့ ဌာနခွဲ၏ စာမေးပွဲရက် နှင့် ရလဒ်များကို မှတ်နိုင်သည်။ မှတ်သော ကျင်းပရက်သည် သင့်ဌာနခွဲအတွက်သာ ဖြစ်သည်။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "dev-instructors.jpg",
          caption: ["Instructors in the branch", "ဌာနခွဲရှိ ဆရာများ"],
        },
      ],
    },
  ],
  admin: [
    {
      title: [
        "Staff accounts: teaching profile",
        "ဝန်ထမ်းအကောင့် — သင်ကြားရေး ပရိုဖိုင်",
      ],
      isNew: true,
      phone: false,
      steps: [
        [
          "For an Instructor or HI, the staff form now has [[Join date]], [[Current star level]] and (instructors) [[Assigned Head Instructor]]. The join date starts their timeline and monthly targets.",
          "Instructor သို့မဟုတ် HI အတွက် ဝန်ထမ်းပုံစံတွင် [[Join date]]၊ [[Current star level]] နှင့် (ဆရာများအတွက်) [[Assigned Head Instructor]] ပါဝင်လာသည်။ စတင်ရက်မှ အချိန်ဇယား နှင့် လစဉ်ပစ်မှတ်များ စတင်သည်။",
        ],
        [
          "[[Import Employee List]] also reads the columns **Join Date**, **Star Level** and **Assigned HI**; a date or HI name it can't read is listed as skipped.",
          "[[Import Employee List]] သည် **Join Date**၊ **Star Level** နှင့် **Assigned HI** ကော်လံများကိုလည်း ဖတ်သည်၊ မဖတ်နိုင်သော ရက်စွဲ သို့မဟုတ် HI အမည်ပါက ကျော်သွားသည့်စာရင်းတွင် ပြမည်။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "exec-userform.jpg",
          caption: [
            "Staff form with the teaching profile",
            "သင်ကြားရေးပရိုဖိုင်ပါ ဝန်ထမ်းပုံစံ",
          ],
        },
      ],
    },
    {
      title: ["Evaluation forms & targets", "အကဲဖြတ်ပုံစံ နှင့် ပစ်မှတ်များ"],
      isNew: true,
      phone: false,
      steps: [
        [
          "[[Settings]] → [[Evaluation forms & targets]]. A warning at the top shows when the observation form doesn't add up.",
          "[[Settings]] → [[Evaluation forms & targets]]။ လေ့လာစစ်ဆေးမှုပုံစံ၏ စုစုပေါင်း မကိုက်ညီပါက အပေါ်တွင် သတိပေးချက် ပြသည်။",
        ],
        [
          "Edit monthly targets (star level, minimum % A), the schedule (each target month, ★★★ in June / December) and whether self-evaluation is required.",
          "လစဉ်ပစ်မှတ် (ကြယ်အဆင့်၊ အနည်းဆုံး A %)၊ အချိန်ဇယား (ပစ်မှတ်ရှိသော လများ၊ ဇွန်/ဒီဇင်ဘာ ★★★) နှင့် ကိုယ်တိုင်အကဲဖြတ်ရန် မဖြစ်မနေလား ကို ပြင်ပါ။",
        ],
        [
          "Edit the ★ / ★★ / ★★★ items, the observation items, the bands and rating labels. New evaluations use the form as it is when they open.",
          "★ / ★★ / ★★★ အချက်များ၊ ကြည့်ရှုစစ်ဆေးမှု အချက်များ၊ အဆင့်သတ်မှတ်ချက် နှင့် အမှတ်အမည်များကို ပြင်ပါ။ အကဲဖြတ်ချက်အသစ်များသည် ဖွင့်သည့်အချိန်ရှိ ပုံစံကို သုံးသည်။",
        ],
        [
          "Start next year's standardized test list from this year's with one button. Pick a year to edit its list: change a test's name, month or planned date, add lines or remove them (a test that already has results can't be removed).",
          "နောက်နှစ် စာမေးပွဲစာရင်းကို ယခုနှစ်စာရင်းမှ ခလုတ်တစ်ချက်ဖြင့် စတင်နိုင်သည်။ နှစ်တစ်ခုကို ရွေး၍ စာရင်းကို ပြင်ပါ — စာမေးပွဲအမည်၊ လ သို့မဟုတ် စီစဉ်ရက်ကို ပြောင်းခြင်း၊ ထည့်ခြင်း၊ ဖယ်ခြင်း (ရလဒ်ရှိပြီးသော စာမေးပွဲကို ဖယ်၍မရပါ)။",
        ],
      ],
      callout: null,
      images: [
        {
          file: "dev-settings.jpg",
          caption: ["Evaluation settings", "အကဲဖြတ်ဆက်တင်များ"],
        },
        {
          file: "flow-test-years.jpg",
          caption: [
            "Editing a year's test list",
            "နှစ်တစ်နှစ်၏ စာမေးပွဲစာရင်း ပြင်ဆင်ခြင်း",
          ],
        },
      ],
    },
  ],
}
