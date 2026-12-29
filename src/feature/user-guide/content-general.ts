// Guide chapters that are the same for every role: getting started, today's tasks, rules and
// the FAQ. Each text is [English, Myanmar]; **bold** and [[On-screen label]] are formatted.
import type { Bi, GuideSection } from "./content"

const section = (
  title: Bi,
  steps: Bi[],
  extra: Partial<GuideSection> = {}
): GuideSection => ({
  title,
  isNew: false,
  phone: false,
  callout: null,
  images: [],
  steps,
  ...extra,
})

// ── 1. Getting started ──────────────────────────────────────────────────────────

export const SIGN_IN = section(
  ["Sign in and find your way", "အကောင့်ဝင်ခြင်း နှင့် စနစ်အတွင်း သွားလာခြင်း"],
  [
    [
      "Open the system's address in a browser on a computer, phone or tablet.",
      "ကွန်ပျူတာ၊ ဖုန်း သို့မဟုတ် တက်ဘလက်ရှိ browser တွင် စနစ်၏လိပ်စာကို ဖွင့်ပါ။",
    ],
    [
      "Enter the email and password head office gave you and press [[Sign in]].",
      "ရုံးချုပ်မှ ပေးထားသော email နှင့် စကားဝှက်ကို ထည့်ပြီး [[Sign in]] ကိုနှိပ်ပါ။",
    ],
    [
      "The menu on the left shows only the pages your role can open. It is grouped by task: [[New families]], [[Students & parents]], [[Classes & attendance]], [[Fees & payments]], [[Learning & progress]], [[Teachers]], [[Sales & reports]] and [[Settings]]. On a phone, open it with the menu button at the top left.",
      "ဘယ်ဘက်မီနူးတွင် သင့်ရာထူး ဖွင့်နိုင်သော စာမျက်နှာများကိုသာ ပြသည်။ လုပ်ငန်းအလိုက် အုပ်စုဖွဲ့ထားသည် — [[New families]]၊ [[Students & parents]]၊ [[Classes & attendance]]၊ [[Fees & payments]]၊ [[Learning & progress]]၊ [[Teachers]]၊ [[Sales & reports]] နှင့် [[Settings]]။ ဖုန်းတွင် ဘယ်ဘက်အပေါ်ရှိ မီနူးခလုတ်ဖြင့် ဖွင့်ပါ။",
    ],
    [
      "Type in [[Filter menu]] to find a page by name.",
      "စာမျက်နှာကို အမည်ဖြင့် ရှာရန် [[Filter menu]] တွင် ရိုက်ပါ။",
    ],
    [
      "Every page says in one line what it is for. Press [[How to]] next to the title to open this guide at the matching section.",
      "စာမျက်နှာတိုင်းတွင် ၎င်း၏ရည်ရွယ်ချက်ကို တစ်ကြောင်းဖြင့် ပြသည်။ ခေါင်းစဉ်ဘေးရှိ [[How to]] ကို နှိပ်လျှင် ဤလမ်းညွှန်၏ သက်ဆိုင်ရာအပိုင်းကို ဖွင့်ပေးသည်။",
    ],
    [
      "Wide lists such as Students and the Credit sheet open in a **Simple** view with the everyday columns; press [[All columns]] for the full sheet. The app remembers your choice.",
      "Students နှင့် Credit sheet ကဲ့သို့ ကော်လံများသော စာရင်းများကို နေ့စဉ်သုံး ကော်လံများပါသော **Simple** ဖြင့် ဖွင့်သည် — စာရင်းအပြည့်အတွက် [[All columns]] ကို နှိပ်ပါ။ သင်ရွေးထားသည်ကို မှတ်ထားသည်။",
    ],
    [
      "Forms show the key facts as short tags (e.g. No approval needed · 1 of 1 used); press [[Show the rules]] to read the full rules in English and Myanmar.",
      "Form များတွင် အဓိကအချက်များကို tag တိုများဖြင့် ပြသည် (ဥပမာ No approval needed · 1 of 1 used) — စည်းမျဉ်းအပြည့်အစုံ (အင်္ဂလိပ် / မြန်မာ) ဖတ်ရန် [[Show the rules]] ကို နှိပ်ပါ။",
    ],
  ],
  {
    images: [
      { file: "login.jpg", caption: ["Sign-in page", "အကောင့်ဝင်စာမျက်နှာ"] },
    ],
  }
)

export const ACCOUNT = section(
  ["Your account", "သင်၏ အကောင့်"],
  [
    [
      "Click your name or picture at the bottom of the menu to open [[My account]].",
      "မီနူးအောက်ခြေရှိ သင့်အမည် သို့မဟုတ် ဓာတ်ပုံကို နှိပ်၍ [[My account]] ကို ဖွင့်ပါ။",
    ],
    [
      "It shows your login email, job title, branches and what you can see. Instructors and HIs also see their join date, stage, star level and this month's target.",
      "Login email၊ ရာထူး၊ ဌာနခွဲများ နှင့် သင်မြင်နိုင်သည့် နယ်ပယ်ကို ပြသည်။ ဆရာနှင့် HI များအတွက် စတင်ရက်၊ အဆင့်၊ ကြယ်အဆင့် နှင့် ယခုလ ပစ်မှတ် ကိုလည်း ပြသည်။",
    ],
    [
      "If something is wrong, ask the Admin — they change it under [[Staff accounts]].",
      "မှားနေပါက Admin ကို ပြောပါ — [[Staff accounts]] တွင် ပြင်ပေးမည်။",
    ],
    [
      "To change your password, use [[Change password]] at the bottom of the page: your current password, then the new one twice (at least 8 characters).",
      "စကားဝှက်ပြောင်းရန် စာမျက်နှာအောက်ခြေရှိ [[Change password]] တွင် လက်ရှိစကားဝှက်၊ ထို့နောက် စကားဝှက်အသစ်ကို နှစ်ကြိမ် ရိုက်ထည့်ပါ (အနည်းဆုံး စာလုံး ၈ လုံး)။",
    ],
    [
      "Sign out with the arrow next to your name.",
      "အမည်ဘေးရှိ မြှားဖြင့် ထွက်ပါ။",
    ],
  ]
)

export const ROLE_ACCESS = section(
  ["Your role and what you can see", "သင်၏ရာထူး နှင့် မြင်နိုင်သည့်အရာများ"],
  [
    [
      "Your **job title** (Instructor, HI, CS …) is linked to a **role**.",
      "သင်၏ **အလုပ်ရာထူး** (Instructor, HI, CS …) သည် **role** တစ်ခုနှင့် ချိတ်ထားသည်။",
    ],
    [
      "For each area your role has **No access**, **View only**, **View & approve**, **Can edit** or **Can edit & approve**.",
      "နယ်ပယ်တစ်ခုချင်းအတွက် သင့်ရာထူးတွင် **ဝင်ခွင့်မရှိ**၊ **ကြည့်ရုံသာ**၊ **ကြည့်ပြီး အတည်ပြု**၊ **ပြင်ဆင်နိုင်** သို့မဟုတ် **ပြင်ဆင်ပြီး အတည်ပြုနိုင်** တစ်ခုခု ရှိသည်။",
    ],
    [
      "Your **data scope** says whose records you see: own classes, own branch, all branches, or (parents) own children.",
      "**ဒေတာနယ်ပယ်** သည် မည်သူ၏ မှတ်တမ်းကို မြင်ရမည်ကို သတ်မှတ်သည် — မိမိအတန်း၊ မိမိဌာနခွဲ၊ ဌာနခွဲအားလုံး သို့မဟုတ် (မိဘများ) မိမိကလေးများ။",
    ],
    [
      '**Instructors and Head Instructors see a parent\'s name only** — no phone, Viber, email or address on any screen, notification or Excel export. Contact the family through Customer Service. The Admin can change this in Business rules → "Teachers can see parent contact info" (Off by default).',
      '**Instructor နှင့် Head Instructor များသည် မိဘ၏ အမည်ကိုသာ မြင်ရသည်** — မည်သည့်စာမျက်နှာ၊ အသိပေးချက် သို့မဟုတ် Excel export တွင်မှ ဖုန်း၊ Viber၊ email နှင့် လိပ်စာ မပါပါ။ မိသားစုကို Customer Service မှတစ်ဆင့် ဆက်သွယ်ပါ။ Admin သည် Business rules → "Teachers can see parent contact info" တွင် ပြောင်းနိုင်သည် (မူလ Off)။',
    ],
    [
      "The Admin changes roles under [[Roles]]. The table below always shows your current access.",
      "Admin သည် [[Roles]] တွင် ရာထူးများကို ပြောင်းလဲသည်။ အောက်ပါဇယားသည် သင်၏ လက်ရှိအသုံးပြုခွင့်ကို အမြဲပြသည်။",
    ],
  ]
)

// ── 2. Your daily tasks ─────────────────────────────────────────────────────────

export const TODAYS_TASKS = section(
  [
    "Today's tasks and the red numbers",
    "Today's tasks နှင့် အနီရောင်နံပါတ်များ",
  ],
  [
    [
      "Your [[Dashboard]] starts with **Today's tasks**: only what is waiting for you, with how many. Each line opens the exact place where you do it.",
      "သင့် [[Dashboard]] သည် **Today's tasks** ဖြင့် စတင်သည် — သင့်ကို စောင့်နေသည်များနှင့် အရေအတွက်ကိုသာ ပြသည်။ တစ်ကြောင်းချင်းစီကို နှိပ်လျှင် လုပ်ရမည့်နေရာကို တိုက်ရိုက်ဖွင့်ပေးသည်။",
    ],
    [
      "Grey lines are for information only (someone else decides). When nothing is waiting it says **All done for today ✓**.",
      "မီးခိုးရောင်လိုင်းများမှာ သိထားရန်သာ ဖြစ်သည် (အခြားသူ ဆုံးဖြတ်သည်)။ စောင့်နေသည် မရှိပါက **All done for today ✓** ဟု ပြသည်။",
    ],
    [
      "The red number next to a menu item is the same count. Hold the mouse over it to see what it counts (e.g. **1 fee due · 2 payments to verify**).",
      "မီနူးဘေးရှိ အနီရောင်နံပါတ်သည် အရေအတွက် အတူတူပင် ဖြစ်သည်။ မောက်စ်ကို ၎င်းပေါ်တင်ထားလျှင် ဘာကိုရေတွက်ထားသည်ကို ပြသည် (ဥပမာ **1 fee due · 2 payments to verify**)။",
    ],
    [
      "The page it opens shows the same numbers on its tabs — e.g. [[Fees due (1)]] — and opens on the first tab with something to do. Pages without tabs list them under the title as **To do here**.",
      "ဖွင့်လိုက်သော စာမျက်နှာ၏ tab များတွင် နံပါတ် အတူတူကို ပြသည် — ဥပမာ [[Fees due (1)]] — လုပ်စရာရှိသော ပထမ tab ကို ဖွင့်ပေးသည်။ Tab မရှိသော စာမျက်နှာများတွင် ခေါင်းစဉ်အောက်၌ **To do here** အဖြစ် ပြသည်။",
    ],
    [
      "[[Notifications]] lists what was sent to you. Pressing one opens that record and outlines its row, not just the page.",
      "[[Notifications]] တွင် သင့်ထံပို့ထားသည်များကို ပြသည်။ တစ်ခုကို နှိပ်လျှင် စာမျက်နှာသာမက ထိုမှတ်တမ်းကို ဖွင့်ပြီး ၎င်း၏အတန်းကို အနားသတ်ပြပေးသည်။",
    ],
  ],
  {
    isNew: true,
    images: [
      {
        file: "general-badges.jpg",
        caption: [
          "The red number, its hover text and the matching tab count",
          "အနီရောင်နံပါတ်၊ ၎င်း၏ ရှင်းလင်းချက် နှင့် ကိုက်ညီသော tab အရေအတွက်",
        ],
      },
    ],
  }
)

// ── 4. Rules & policies ─────────────────────────────────────────────────────────

export const RULES_LEAVE = section(
  ["Leave and make-up classes", "ခွင့် နှင့် အစားထိုးအတန်း"],
  [
    [
      "Leave allowed per package: **12 classes – 1**, **24 – 2**, **36 – 3**, **48 – 4**, **60 – 5**.",
      "Package တစ်ခုလျှင် ခွင့်ရက် — **အတန်း ၁၂ – ၁**၊ **၂၄ – ၂**၊ **၃၆ – ၃**၊ **၄၈ – ၄**၊ **၆၀ – ၅**။",
    ],
    [
      "Tell the school at least **2 hours before class**. Ordinary leave needs no approval.",
      "အတန်းမစမီ အနည်းဆုံး **၂ နာရီ** ကြိုတင် အကြောင်းကြားပါ။ ပုံမှန်ခွင့်အတွက် အတည်ပြုချက် မလိုပါ။",
    ],
    [
      "Each leave gets a make-up class **after the package ends, in the same class**. Make-ups after the package are still given if the package has expired.",
      "ခွင့်တစ်ခုစီအတွက် **package ပြီးဆုံးပြီးနောက် တူညီသောအတန်းတွင်** အစားထိုးအတန်း ရသည်။ Package သက်တမ်းကုန်သွားလျှင်လည်း အစားထိုးအတန်း ဆက်ရသည်။",
    ],
    [
      "**Special / Emergency** leave is decided by the roles set in Settings (CEO, CO or Admin by default) and shares the same allowance. Staff choose it with the **Special / Emergency case** option on the Leave or On hold form — there is no separate Special Leave type.",
      "**Special / Emergency** ခွင့်ကို Settings တွင် သတ်မှတ်ထားသော ရာထူးများ (ပုံသေ — CEO၊ CO သို့မဟုတ် Admin) က ဆုံးဖြတ်ပြီး ခွင့်ရက် အရေအတွက်ကို အတူတူ သုံးသည်။ ဝန်ထမ်းများသည် Leave သို့မဟုတ် On hold ပုံစံရှိ **Special / Emergency case** ကို ရွေးပါ — သီးခြား Special Leave အမျိုးအစား မရှိတော့ပါ။",
    ],
  ],
  {
    callout: [
      "The numbers here are today's settings. The Admin changes them under [[Leave types]] and [[Business rules]].",
      "ဤနံပါတ်များမှာ လက်ရှိ ဆက်တင်များ ဖြစ်သည်။ Admin က [[Leave types]] နှင့် [[Business rules]] တွင် ပြောင်းလဲသည်။",
    ],
  }
)

export const RULES_HOLD = section(
  ["On hold and package expiry", "On hold နှင့် package သက်တမ်းကုန်ဆုံးခြင်း"],
  [
    [
      "A package is **valid** for: 12 classes – 3 months, 24 – 6, 36 – 9, 48 – 12, 60 – 15 months from its start (packages starting on or after 1 Dec 2026). The student page shows **Valid until**.",
      "Package **သက်တမ်း** — အတန်း ၁၂ – ၃ လ၊ ၂၄ – ၆ လ၊ ၃၆ – ၉ လ၊ ၄၈ – ၁၂ လ၊ ၆၀ – ၁၅ လ (၂၀၂၆ ဒီဇင်ဘာ ၁ ရက် သို့မဟုတ် နောက်ပိုင်း စတင်သော package များ)။ ကျောင်းသားစာမျက်နှာတွင် **Valid until** ကို ပြသည်။",
    ],
    [
      "**On hold** pauses a package. Allowance: 12 classes – 30 days, 24 or 36 – 60 days, 48 or 60 – 90 days. Days on hold move **Valid until** later.",
      "**On hold** သည် package ကို ခေတ္တရပ်ထားသည်။ ခွင့်ပြုရက် — အတန်း ၁၂ – ရက် ၃၀၊ ၂၄ သို့မဟုတ် ၃၆ – ရက် ၆၀၊ ၄၈ သို့မဟုတ် ၆၀ – ရက် ၉၀။ On hold ရက်များအတိုင်း **Valid until** ကို နောက်ဆုတ်ပေးသည်။",
    ],
    [
      "On hold can be used once every 3 months. The class seat is kept for 30 days; a Seat Deposit of one month's fee keeps it longer.",
      "On hold ကို ၃ လ တစ်ကြိမ် သုံးနိုင်သည်။ အတန်းနေရာကို ရက် ၃၀ ထိန်းထားပေးသည် — တစ်လစာ Seat Deposit ပေးလျှင် ပိုကြာကြာ ထိန်းထားသည်။",
    ],
    [
      "A school closure adds 7 days to **Valid until** for each class week closed.",
      "ကျောင်းပိတ်ရက်ရှိပါက ပိတ်သော အတန်းရက်သတ္တပတ်တစ်ခုလျှင် **Valid until** တွင် ရက် ၇ ရက် ထပ်ပေါင်းသည်။",
    ],
    [
      "When **Valid until** is within 14 days, or 3 paid classes or fewer are left, the child shows **Payment ending soon** and the RM team is told.",
      "**Valid until** ရက် ၁၄ ရက်အတွင်း ရောက်လာလျှင် သို့မဟုတ် ငွေပေးပြီးအတန်း ၃ ခု သို့မဟုတ် နည်းသော အတန်းသာ ကျန်လျှင် ကလေးကို **Payment ending soon** ဟု ပြပြီး RM အဖွဲ့ထံ အကြောင်းကြားသည်။",
    ],
  ]
)

export const RULES_TC = section(
  ["Rules (T&C) for parents", "မိဘများအတွက် စည်းမျဉ်းများ (T&C)"],
  [
    [
      "[[Rules & regulations]] shows the rules in force, in English and Myanmar.",
      "[[Rules & regulations]] တွင် လက်ရှိ အသုံးပြုနေသော စည်းမျဉ်းများကို အင်္ဂလိပ် နှင့် မြန်မာ ဖြင့် ပြသည်။",
    ],
    [
      "The Admin publishes a new version with [[Publish]]; parents get at least 30 days' notice and accept it in the app.",
      "Admin က [[Publish]] ဖြင့် ဗားရှင်းအသစ်ကို ထုတ်ပြန်သည် — မိဘများကို အနည်းဆုံး ရက် ၃၀ ကြိုတင် အကြောင်းကြားပြီး app တွင် လက်ခံရသည်။",
    ],
    [
      "Staff can see which parents have not accepted yet on the same page.",
      "မည်သည့်မိဘများ မလက်ခံရသေးသည်ကို ဝန်ထမ်းများ ထိုစာမျက်နှာတွင်ပင် ကြည့်နိုင်သည်။",
    ],
  ]
)

// ── 5. FAQ / troubleshooting ───────────────────────────────────────────────────

export const FAQ: readonly { q: Bi; a: Bi }[] = [
  {
    q: [
      "A menu item has a red number but I can't find the item.",
      "မီနူးတွင် အနီရောင်နံပါတ်ရှိသော်လည်း ထိုအရာကို ရှာမတွေ့ပါ။",
    ],
    a: [
      "Hold the mouse over the number to see what it counts, then open the page: the tab with the same number holds the items (or **To do here** under the title).",
      "နံပါတ်ပေါ်တွင် မောက်စ်တင်၍ ဘာကိုရေတွက်ထားသည်ကို ကြည့်ပြီး စာမျက်နှာကို ဖွင့်ပါ — နံပါတ်တူသော tab (သို့မဟုတ် ခေါင်းစဉ်အောက်ရှိ **To do here**) တွင် ရှိသည်။",
    ],
  },
  {
    q: [
      "I can't see a page a colleague uses.",
      "လုပ်ဖော်ကိုင်ဖက် သုံးနေသော စာမျက်နှာကို ကျွန်ုပ် မမြင်ရပါ။",
    ],
    a: [
      "The menu only shows pages your role can open. Check **Your role and what you can see** above; ask the Admin if you need more access.",
      "မီနူးသည် သင့်ရာထူး ဖွင့်နိုင်သော စာမျက်နှာများကိုသာ ပြသည်။ အထက်ရှိ **Your role and what you can see** ကို ကြည့်ပါ — ပိုမိုလိုအပ်ပါက Admin ကို မေးပါ။",
    ],
  },
  {
    q: [
      "A student page and the Fees page show different amounts.",
      "ကျောင်းသားစာမျက်နှာ နှင့် Fees စာမျက်နှာတွင် ပမာဏ မတူပါ။",
    ],
    a: [
      "They use the same calculation (verified payments, minus classes used). A payment waiting under [[To verify]] does not count until it is verified.",
      "တွက်နည်း အတူတူကို သုံးသည် (အတည်ပြုပြီး ငွေပေးချေမှု နုတ် သုံးပြီးအတန်းများ)။ [[To verify]] တွင် စောင့်နေသော ငွေပေးချေမှုကို အတည်ပြုပြီးမှသာ ထည့်တွက်သည်။",
    ],
  },
  {
    q: [
      "The Credit sheet says a class has no attendance.",
      "Credit sheet တွင် အတန်းတစ်ခု၌ တက်ရောက်မှု မရှိဟု ပြသည်။",
    ],
    a: [
      "Press [[Open attendance]] on the banner (or the student's row) and record the missing dates. The flag disappears once they are recorded.",
      "Banner (သို့မဟုတ် ကျောင်းသား၏အတန်း) ရှိ [[Open attendance]] ကို နှိပ်ပြီး ကျန်နေသော ရက်များကို မှတ်တမ်းတင်ပါ။ မှတ်တမ်းတင်ပြီးသည်နှင့် သတိပေးချက် ပျောက်သွားသည်။",
    ],
  },
  {
    q: [
      "Something I sent was sent back to me.",
      "ကျွန်ုပ် ပို့ထားသည်ကို ပြန်ပို့ခံရသည်။",
    ],
    a: [
      "Open it from [[Notifications]]: the comment says what to correct. Correct it and submit it again.",
      "[[Notifications]] မှ ဖွင့်ပါ — မှတ်ချက်တွင် ပြင်ရမည့်အချက်ကို ဖော်ပြထားသည်။ ပြင်ပြီး ထပ်မံ တင်ပြပါ။",
    ],
  },
  {
    q: ["I forgot my password.", "စကားဝှက် မေ့သွားသည်။"],
    a: [
      "Ask the Admin to set a new one under [[Staff accounts]], then change it under [[My account]].",
      "[[Staff accounts]] တွင် အသစ်သတ်မှတ်ပေးရန် Admin ကို ပြောပါ၊ ထို့နောက် [[My account]] တွင် ပြောင်းပါ။",
    ],
  },
]

// ── Extra step-by-step guides ───────────────────────────────────────────────────

/** Leave & On hold for the branch team (CS, Center Manager, Admin). */
export const LEAVE_DESK = section(
  ["Leave and On hold requests", "ခွင့် နှင့် On hold တောင်းဆိုချက်များ"],
  [
    [
      "Open [[Leave & On hold]]. It opens on [[Requests]] when something is waiting; the tab shows how many.",
      "[[Leave & On hold]] ကို ဖွင့်ပါ။ စောင့်နေသည် ရှိပါက [[Requests]] ကို ဖွင့်ပေးပြီး tab တွင် အရေအတွက်ကို ပြသည်။",
    ],
    [
      "**Waiting for you** lists the requests you decide. Press [[Review]], check the dates and allowance tags, then approve or reject.",
      "**Waiting for you** တွင် သင်ဆုံးဖြတ်ရမည့် တောင်းဆိုချက်များကို ပြသည်။ [[Review]] ကို နှိပ်ပြီး ရက်များ နှင့် ခွင့်ရက် tag များကို စစ်ဆေး၍ အတည်ပြု သို့မဟုတ် ငြင်းပယ်ပါ။",
    ],
    [
      "**Waiting for others** shows Special / Emergency cases for Management, for information.",
      "**Waiting for others** တွင် စီမံခန့်ခွဲမှုထံ ရောက်နေသော Special / Emergency ကိစ္စများကို သိထားရန် ပြသည်။",
    ],
    [
      "A leave that needs no approval is approved as it is entered: **Decided by** says **Auto (no approval needed)**, and **Entered by** names the person who entered it (or Parent (app)).",
      "အတည်ပြုချက် မလိုသော ခွင့်သည် ထည့်လိုက်သည်နှင့် အတည်ဖြစ်သည် — **Decided by** တွင် **Auto (no approval needed)** ဟု ပြပြီး **Entered by** တွင် ထည့်သွင်းသူ (သို့မဟုတ် Parent (app)) ကို ပြသည်။",
    ],
    [
      "The leave form lists **every remaining session** of the package. Make-up classes after the package, and classes after the Valid until date, are listed greyed out with the reason.",
      "ခွင့်ပုံစံတွင် package ၏ **ကျန်ရှိသော အတန်းအားလုံး** ကို ပြသည်။ Package ပြီးနောက် အစားထိုးအတန်းများနှင့် Valid until ရက်နောက်ပိုင်း အတန်းများကို မှိန်ထားပြီး အကြောင်းရင်းကို ပြသည်။",
    ],
    [
      "**Make-ups to arrange** lists approved leave with no make-up class yet. Press [[Schedule make-up]] on each row.",
      "**Make-ups to arrange** တွင် အစားထိုးအတန်း မစီစဉ်ရသေးသော အတည်ပြုပြီးခွင့်များကို ပြသည်။ အတန်းတစ်ခုစီရှိ [[Schedule make-up]] ကို နှိပ်ပါ။",
    ],
    [
      "To enter a request for a parent, use the form at the top of the page. The tags show the allowance left; [[Show the rules]] has the full rules.",
      "မိဘကိုယ်စား တောင်းဆိုချက်ထည့်ရန် စာမျက်နှာထိပ်ရှိ form ကို သုံးပါ။ Tag များတွင် ကျန်ရှိသော ခွင့်ရက်ကို ပြပြီး [[Show the rules]] တွင် စည်းမျဉ်းအပြည့်ရှိသည်။",
    ],
  ],
  {
    images: [
      {
        file: "cs-leave.jpg",
        caption: [
          "Requests: waiting for you, waiting for others, make-ups to arrange",
          "Requests — သင့်ကိုစောင့်နေသည်၊ အခြားသူကိုစောင့်နေသည်၊ စီစဉ်ရန် အစားထိုးအတန်းများ",
        ],
      },
    ],
  }
)

/** Fees for CS and the Center Manager. */
export const FEES_DESK = section(
  [
    "Fees due, payments to verify and refunds",
    "ပေးရန်ကျသော ကြေး၊ အတည်ပြုရန် ငွေပေးချေမှု နှင့် ငွေပြန်အမ်းခြင်း",
  ],
  [
    [
      "Open [[Fees & payments]]. It opens on the first tab with something to do; each tab shows its count, e.g. [[Fees due (1)]].",
      "[[Fees & payments]] ကို ဖွင့်ပါ။ လုပ်စရာရှိသော ပထမ tab ကို ဖွင့်ပေးပြီး tab တိုင်းတွင် အရေအတွက် ပြသည် — ဥပမာ [[Fees due (1)]]။",
    ],
    [
      "[[Fees due]]: families to contact. Overdue rows are highlighted; press [[Invoice]] to send the invoice.",
      "[[Fees due]] — ဆက်သွယ်ရမည့် မိသားစုများ။ ရက်လွန်နေသော အတန်းများကို အရောင်ဖြင့် ပြထားသည် — ငွေတောင်းခံလွှာ ပို့ရန် [[Invoice]] ကို နှိပ်ပါ။",
    ],
    [
      "[[To verify]]: bank and digital payments. Check each reached the account, then verify or reject it.",
      "[[To verify]] — ဘဏ် နှင့် ဒစ်ဂျစ်တယ် ငွေပေးချေမှုများ။ အကောင့်သို့ ရောက်/မရောက် စစ်ပြီး အတည်ပြု သို့မဟုတ် ငြင်းပယ်ပါ။",
    ],
    [
      "A payment you recorded yourself shows [[Waiting for another staff member to verify]] — someone else must verify it. The Admin can turn this off in [[Settings]] → [[Business rules]] → **Payment must be verified by a different person**.",
      "သင်ကိုယ်တိုင် မှတ်တမ်းတင်ထားသော ငွေပေးချေမှုတွင် [[Waiting for another staff member to verify]] ဟု ပြသည် — အခြားဝန်ထမ်းတစ်ဦးက အတည်ပြုရမည်။ Admin က [[Settings]] → [[Business rules]] → **Payment must be verified by a different person** တွင် ပိတ်နိုင်သည်။",
    ],
    [
      "[[Outstanding balances]]: what each family still owes. [[Refunds]]: requests the Center Manager decides.",
      "[[Outstanding balances]] — မိသားစုတစ်ခုစီ ကျန်ရှိသော ပေးရန်ငွေ။ [[Refunds]] — Center Manager ဆုံးဖြတ်ရမည့် တောင်းဆိုချက်များ။",
    ],
    [
      "[[Credit sheet]]: the **Check** column only shows something when action is needed, e.g. **2 classes without attendance: 1 Dec, 8 Dec**. Press the row to open attendance. A whole class missing a date gets one banner.",
      "[[Credit sheet]] — **Check** ကော်လံတွင် လုပ်ဆောင်ရန်လိုမှသာ ပြသည်၊ ဥပမာ **2 classes without attendance: 1 Dec, 8 Dec**။ Attendance ကို ဖွင့်ရန် အတန်းကို နှိပ်ပါ။ အတန်းတစ်ခုလုံး ရက်တစ်ရက် မှတ်တမ်းမရှိပါက banner တစ်ခုတည်း ပြသည်။",
    ],
  ],
  {
    images: [
      {
        file: "cs-fees.jpg",
        caption: [
          "Fees & payments with a count on each tab",
          "Tab တိုင်းတွင် အရေအတွက်ပါသော Fees & payments",
        ],
      },
    ],
  }
)

/** Curriculum for the Admin and Head Instructors. */
export const CURRICULUM = section(
  ["Curriculum", "သင်ရိုးညွှန်းတမ်း"],
  [
    [
      "Open [[Learning & progress]] → [[Curriculum]]. The [[Lessons]] tab lists every weekly lesson by age, e.g. **Year 0 · 6 months · Week 1 (0.6.1)**.",
      "[[Learning & progress]] → [[Curriculum]] ကို ဖွင့်ပါ။ [[Lessons]] tab တွင် အပတ်စဉ်သင်ခန်းစာအားလုံးကို အသက်အလိုက် ပြသည်၊ ဥပမာ **Year 0 · 6 months · Week 1 (0.6.1)**။",
    ],
    [
      "Pick a year, then a month, in [[By age]] on the left, or type in the search box (e.g. 0.6.2 or Greeting).",
      "ဘယ်ဘက်ရှိ [[By age]] တွင် နှစ်၊ ထို့နောက် လကို ရွေးပါ သို့မဟုတ် ရှာဖွေရန်အကွက်တွင် ရိုက်ပါ (ဥပမာ 0.6.2 သို့မဟုတ် Greeting)။",
    ],
    [
      "Click a lesson to see its evaluation points, activities and materials on the right. Press [[Edit lesson]] to change it.",
      "သင်ခန်းစာကို နှိပ်လျှင် ညာဘက်တွင် အမှတ်ပေးချက်များ၊ လုပ်ဆောင်ချက်များ နှင့် ပစ္စည်းများကို ပြသည်။ ပြင်ရန် [[Edit lesson]] ကို နှိပ်ပါ။",
    ],
    [
      "An orange note means the lesson needs checking (e.g. the same point listed twice). Tick [[Has missing data]] to see only those.",
      "လိမ္မော်ရောင်မှတ်ချက်သည် သင်ခန်းစာကို စစ်ဆေးရန်လိုသည်ဟု ဆိုလိုသည် (ဥပမာ အမှတ်ပေးချက် တစ်ခုတည်းကို နှစ်ကြိမ်ထည့်ထားခြင်း)။ ၎င်းတို့ကိုသာကြည့်ရန် [[Has missing data]] ကို အမှန်ခြစ်ပါ။",
    ],
    [
      "To hide a lesson from teachers, use [[⋯]] → [[Deactivate]]. Delete only appears for lessons no class has used.",
      "ဆရာများထံမှ သင်ခန်းစာကို ဝှက်ရန် [[⋯]] → [[Deactivate]] ကို သုံးပါ။ မည်သည့်အတန်းမှ မသုံးရသေးသော သင်ခန်းစာများအတွက်သာ Delete ပေါ်သည်။",
    ],
    [
      "[[Import / Export]] loads a lesson workbook or CSV, gives the CSV template and exports the list. [[New lesson]] adds one.",
      "[[Import / Export]] ဖြင့် သင်ခန်းစာ workbook သို့မဟုတ် CSV ထည့်ခြင်း၊ CSV template ရယူခြင်း နှင့် စာရင်းထုတ်ခြင်း ပြုလုပ်နိုင်သည်။ [[New lesson]] ဖြင့် အသစ်ထည့်ပါ။",
    ],
  ],
  {
    isNew: true,
    callout: [
      "The other tabs (activity categories, recitation texts, exercise sheets, image training) are the shared material all lessons use.",
      "အခြား tab များ (လုပ်ဆောင်ချက်အမျိုးအစား၊ ရွတ်ဆိုစာ၊ လေ့ကျင့်ခန်းစာရွက်၊ image training) သည် သင်ခန်းစာအားလုံး အတူသုံးသော ပစ္စည်းများ ဖြစ်သည်။",
    ],
    images: [
      {
        file: "curriculum.jpg",
        caption: [
          "Curriculum: lessons by age, with one lesson open",
          "Curriculum — အသက်အလိုက် သင်ခန်းစာများ၊ သင်ခန်းစာတစ်ခု ဖွင့်ထား",
        ],
      },
    ],
  }
)

/** This week's lesson for instructors (read only). */
export const THIS_WEEK = section(
  ["This week's lesson", "ဤအပတ် သင်ခန်းစာ"],
  [
    [
      "Open [[Learning & progress]] → [[This week's lesson]]. Each of your classes shows what it teaches this week, today's class first.",
      "[[Learning & progress]] → [[This week's lesson]] ကို ဖွင့်ပါ။ သင့်အတန်းတစ်ခုစီ ဤအပတ် သင်မည့်အကြောင်းအရာကို ယနေ့အတန်း အရင်ဖြင့် ပြသည်။",
    ],
    [
      "Press an activity's arrow to read how to do it, the advice for instructors and the home suggestions.",
      "လုပ်ဆောင်ချက်တစ်ခု၏ မြှားကို နှိပ်၍ လုပ်ဆောင်ပုံ၊ ဆရာများအတွက် အကြံပြုချက် နှင့် အိမ်တွင်လုပ်ရန် အကြံပြုချက်များကို ဖတ်ပါ။",
    ],
    [
      "To change a lesson, ask your Head Instructor.",
      "သင်ခန်းစာကို ပြောင်းလဲလိုပါက Head Instructor ကို ပြောပါ။",
    ],
  ],
  {
    isNew: true,
    images: [
      {
        file: "instructor-this-week.jpg",
        caption: [
          "This week's lesson for each of your classes",
          "သင့်အတန်းတစ်ခုစီအတွက် ဤအပတ် သင်ခန်းစာ",
        ],
      },
    ],
  }
)
