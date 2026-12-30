/**
 * The 2026 Outstanding Awards, encoded from the client's own announcement ("SHICHIDA MYANMAR ဆုပေးပွဲ
 * နှင့် ပတ်သက်ပြီး မိဘများထံ အသိပေးခြင်း"). Pure and unit-testable (same reasoning as lib/da-calc.ts):
 * the server works out the attendance metrics, this file decides which criteria pass.
 *
 * Some criteria can be checked from the system's own attendance records ("auto"); the rest are
 * things only staff can confirm (Orientation attended, Parenting Workshop certificate, homework
 * practice…) and are ticked on the nomination ("manual").
 */

export const AWARD_TYPES = [
  "Amazing Mom & Dad",
  "Amazing Guardian",
  "Amazing Supporter",
  "Perfect Attendance",
  "Outstanding Student",
  "Graduation",
] as const;
export type AwardType = (typeof AWARD_TYPES)[number];

/** The award windows from the announcement — held in the `awardPeriod` Setting so next year's
 *  programme is a settings change, not a code change. Dates are inclusive, "YYYY-MM-DD". */
export type AwardPeriod = {
  label: string;
  start: string; // 2026-01-01 — Mom & Dad / Guardian / Supporter / Perfect Attendance window
  end: string; // 2026-09-30
  outstandingStart: string; // 2025-10-01 — Outstanding Student window runs to the same end date
  videoDeadline?: string; // the Outstanding Student video submission window's last day, once announced
};

export const DEFAULT_AWARD_PERIOD: AwardPeriod = {
  label: "2026",
  start: "2026-01-01",
  end: "2026-09-30",
  outstandingStart: "2025-10-01",
};

/** The thresholds behind the criteria — the `awardCriteria` Setting, so CEO / COO can tune them per
 *  award year (BRD M16). */
export type AwardThresholds = { classes: number; attendancePct: number; accompanied: number; graduationYears: number };
export const DEFAULT_AWARD_THRESHOLDS: AwardThresholds = { classes: 24, attendancePct: 75, accompanied: 12, graduationYears: 2 };

/** Facts about one child and family, worked out server-side from attendance, guardian, leave and
 *  event records (BRD M16 — "auto-check from system data"). */
export type AwardMetrics = {
  classesInWindow: number; // attended (Present / Make-up) between period.start and period.end
  attendancePctInWindow: number | null; // attended ÷ (attended + absent + leave); block leave excluded
  classesOutstandingWindow: number; // attended between period.outstandingStart and period.end
  currentlyAttending: boolean; // has an active enrollment today
  perfectSinceStart: boolean; // never absent / on leave since the child first started
  yearsEnrolled: number; // continuous years of attendance (no gap of more than 3 months)
  accompanied: { momDad: number; guardian: number; supporter: number }; // sessions in the window, by who came
  lateArrivals: number; // sessions in the window marked Late
  unnotifiedAbsences: number; // absences in the window without leave requested beforehand
  orientation: boolean; // the family attended an Orientation
  workshopCert: boolean; // the family holds a Parenting Workshop certificate
};

/** auto = from system data; evaluation = the instructor / HI judges it; manual = CS confirms it. */
export type CriterionKind = "auto" | "evaluation" | "manual";
export type Criterion = { id: string; label: string; kind: CriterionKind };

const C = {
  classes24: { id: "classes24", label: "Attended at least 24 classes in the period and is still attending", kind: "auto" },
  attendance75: { id: "attendance75", label: "75% attendance or more in that period", kind: "auto" },
  perfect: { id: "perfect", label: "100% attendance — never missed a class since starting", kind: "auto" },
  classes24Outstanding: { id: "classes24Outstanding", label: "Attended at least 24 classes from October last year to September", kind: "auto" },
  twoYears: { id: "twoYears", label: "At least 2 consecutive years at a Shichida Myanmar branch", kind: "auto" },
  orientation: { id: "orientation", label: "Attended the school's Orientation", kind: "auto" },
  orientationProxy: { id: "orientation", label: "Attended the school's Orientation (on the parents' behalf if they could not)", kind: "auto" },
  workshop: { id: "workshop", label: "Attended the Parenting Workshop and received the certificate", kind: "auto" },
  workshopProxy: { id: "workshop", label: "Attended the Parenting Workshop (on the parents' behalf if needed) and received the certificate", kind: "auto" },
  with12MomDad: { id: "with12", label: "Mom or Dad attended at least 12 classes together with the child", kind: "auto" },
  with12Guardian: { id: "with12", label: "A grandparent or family-member guardian attended at least 12 classes with the child", kind: "auto" },
  with12Supporter: { id: "with12", label: "The supporter attended at least 12 classes with the child", kind: "auto" },
  letter: { id: "letter", label: "Recommendation letter from both parents naming them an Amazing Supporter (uploaded)", kind: "manual" },
  punctual: { id: "punctual", label: "Brings the child to class on time — no late arrival in the period", kind: "auto" },
  leaveNotice: { id: "leaveNotice", label: "Every absence had leave requested beforehand", kind: "auto" },
  homework: { id: "homework", label: "Practises the instructor's homework with the child regularly and shows it to the instructor", kind: "evaluation" },
  discuss: { id: "discuss", label: "Discusses the child's strengths and weaknesses openly with the instructor", kind: "evaluation" },
  cooperate: { id: "cooperate", label: "Cooperates with the school", kind: "evaluation" },
  video: { id: "video", label: "Submitted a video of the child's activities within the school's submission window", kind: "manual" },
  videoQuality: { id: "videoQuality", label: "Instructor / HI evaluation: the video shows the child meeting the school's criteria", kind: "evaluation" },
  lessonsDone: { id: "lessonsDone", label: "Has completed the lesson programme", kind: "manual" },
  commBook: { id: "commBook", label: "Communication Book verified (a lost or damaged book with no record is excluded)", kind: "evaluation" },
} satisfies Record<string, Criterion>;

const GUARDIAN_HABITS = [C.punctual, C.leaveNotice, C.homework, C.discuss, C.cooperate];

export const AWARD_CRITERIA: Record<AwardType, Criterion[]> = {
  "Amazing Mom & Dad": [C.classes24, C.attendance75, C.orientation, C.workshop, C.with12MomDad, ...GUARDIAN_HABITS, C.commBook],
  "Amazing Guardian": [C.classes24, C.attendance75, C.orientationProxy, C.workshopProxy, C.with12Guardian, ...GUARDIAN_HABITS, C.commBook],
  "Amazing Supporter": [C.classes24, C.attendance75, C.orientationProxy, C.workshopProxy, C.with12Supporter, C.letter, ...GUARDIAN_HABITS, C.commBook],
  "Perfect Attendance": [C.classes24, C.perfect],
  "Outstanding Student": [C.classes24Outstanding, C.video, C.videoQuality],
  Graduation: [C.twoYears, C.lessonsDone],
};

/** The parent awards — a missing Communication Book excludes the family (BRD M16). */
export const PARENT_AWARDS: AwardType[] = ["Amazing Mom & Dad", "Amazing Guardian", "Amazing Supporter"];

/** Who the award honours besides the child — drives the "guardian" fields on a nomination. */
export const AWARD_RECIPIENT: Record<AwardType, "parent" | "guardian" | "supporter" | "child"> = {
  "Amazing Mom & Dad": "parent",
  "Amazing Guardian": "guardian",
  "Amazing Supporter": "supporter",
  "Perfect Attendance": "child",
  "Outstanding Student": "child",
  Graduation: "child",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthYear = (iso: string) => `${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

/** The window an award is judged over, e.g. "Jan 2026 – Sep 2026" (Outstanding Student: from October). */
export function awardWindowLabel(period: AwardPeriod, type: AwardType): string {
  if (type === "Graduation") return `2 years to ${monthYear(period.end)}`;
  return `${monthYear(type === "Outstanding Student" ? period.outstandingStart : period.start)} – ${monthYear(period.end)}`;
}

export function isAwardType(s: string): s is AwardType {
  return (AWARD_TYPES as readonly string[]).includes(s);
}

function autoPass(type: AwardType, id: string, m: AwardMetrics, t: AwardThresholds): boolean {
  switch (id) {
    case "classes24":
      return m.classesInWindow >= t.classes && m.currentlyAttending;
    case "attendance75":
      return m.attendancePctInWindow !== null && m.attendancePctInWindow >= t.attendancePct;
    case "perfect":
      return m.perfectSinceStart && m.attendancePctInWindow === 100;
    case "classes24Outstanding":
      return m.classesOutstandingWindow >= t.classes;
    case "twoYears":
      return m.yearsEnrolled >= t.graduationYears;
    case "orientation":
      return m.orientation;
    case "workshop":
      return m.workshopCert;
    case "with12": {
      const n = type === "Amazing Mom & Dad" ? m.accompanied.momDad : type === "Amazing Guardian" ? m.accompanied.guardian : m.accompanied.supporter;
      return n >= t.accompanied;
    }
    case "punctual":
      return m.lateArrivals === 0;
    case "leaveNotice":
      return m.unnotifiedAbsences === 0;
    default:
      return false;
  }
}

export type CriterionResult = Criterion & { pass: boolean };

/** Every criterion for an award with pass/fail — auto ones from the metrics, the rest from the
 *  nomination's own checklist (missing = not yet confirmed = fail). */
export function evaluateAward(type: AwardType, metrics: AwardMetrics, checklist: Record<string, boolean> = {}, t: AwardThresholds = DEFAULT_AWARD_THRESHOLDS): { results: CriterionResult[]; allPass: boolean } {
  const results = AWARD_CRITERIA[type].map((c) => ({ ...c, pass: c.kind === "auto" ? autoPass(type, c.id, metrics, t) : !!checklist[c.id] }));
  return { results, allPass: results.every((r) => r.pass) };
}

/** Awards a family already meets on the system data alone — the candidates to nominate. */
export function autoEligibleAwards(metrics: AwardMetrics, t: AwardThresholds = DEFAULT_AWARD_THRESHOLDS): AwardType[] {
  return AWARD_TYPES.filter((type) => AWARD_CRITERIA[type].filter((c) => c.kind === "auto").every((c) => autoPass(type, c.id, metrics, t)));
}

type AttendanceLike = { date: Date; status: string; guardian?: string | null; arrival?: string | null };

const DAY = 86400000;

/** Works out the metrics from a child's attendance records across all their enrollments, the
 *  leave requests behind them, and the family's event record. */
export function computeAwardMetrics(input: {
  records: AttendanceLike[];
  joinedAt: Date;
  currentlyAttending: boolean;
  period: AwardPeriod;
  today?: Date;
  leaves?: { date: Date; submittedAt: Date }[];
  orientation?: boolean;
  workshopCert?: boolean;
}): AwardMetrics {
  const { records, period } = input;
  const start = new Date(`${period.start}T00:00:00Z`).getTime();
  const end = new Date(`${period.end}T23:59:59Z`).getTime();
  const outStart = new Date(`${period.outstandingStart}T00:00:00Z`).getTime();
  const attended = (r: AttendanceLike) => r.status === "PRESENT" || r.status === "MAKEUP";
  const missed = (r: AttendanceLike) => r.status === "ABSENT" || r.status === "LEAVE";
  const inWin = (r: AttendanceLike, from: number) => r.date.getTime() >= from && r.date.getTime() <= end;

  const window = records.filter((r) => inWin(r, start));
  const classesInWindow = window.filter(attended).length;
  const countedInWindow = window.filter((r) => attended(r) || missed(r)).length;
  const attendancePctInWindow = countedInWindow ? Math.round((classesInWindow / countedInWindow) * 100) : null;
  const classesOutstandingWindow = records.filter((r) => inWin(r, outStart) && attended(r)).length;
  const perfectSinceStart = records.length > 0 && !records.some(missed);

  // Continuous attendance: the run of classes ending at the latest one with no gap over 3 months.
  const dates = records.map((r) => r.date.getTime()).sort((a, b) => a - b);
  let runStart = dates[0] ?? 0;
  for (let i = 1; i < dates.length; i++) if (dates[i] - dates[i - 1] > 92 * DAY) runStart = dates[i];
  const yearsEnrolled = dates.length ? (dates[dates.length - 1] - runStart) / (365.25 * DAY) : 0;

  const present = window.filter(attended);
  const leaves = input.leaves ?? [];
  // An absence is unnotified when it's marked Absent, or the leave for it was only requested
  // after the class day (Leave marked by the teacher with no request on file was notified).
  const lateRequest = (r: AttendanceLike) => leaves.some((l) => Math.abs(l.date.getTime() - r.date.getTime()) < DAY && l.submittedAt.getTime() >= r.date.getTime() + DAY);
  const unnotifiedAbsences = window.filter((r) => r.status === "ABSENT" || (r.status === "LEAVE" && lateRequest(r))).length;

  return {
    classesInWindow,
    attendancePctInWindow,
    classesOutstandingWindow,
    currentlyAttending: input.currentlyAttending,
    perfectSinceStart,
    yearsEnrolled: Math.round(yearsEnrolled * 10) / 10,
    accompanied: {
      momDad: present.filter((r) => r.guardian === "MOM" || r.guardian === "DAD").length,
      guardian: present.filter((r) => r.guardian === "GRANDPARENT" || r.guardian === "OTHER_FAMILY").length,
      supporter: present.filter((r) => r.guardian === "SUPPORTER").length,
    },
    lateArrivals: window.filter((r) => r.arrival === "LATE").length,
    unnotifiedAbsences,
    orientation: !!input.orientation,
    workshopCert: !!input.workshopCert,
  };
}
