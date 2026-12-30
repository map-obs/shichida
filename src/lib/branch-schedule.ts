/**
 * Per-branch operating days and 50-minute class slots (BRD M6): YGN Tue–Sat 9:00 / 10:30 / 12:00 /
 * 1:30 / 3:20 / 4:45, MDY Mon–Sat and NPT Tue–Sat 9:30 / 11:00 / 12:30 / 2:00 / 3:30 / 5:00. Each
 * branch row stores its own copy (editable under Administration → Branches & rooms); these are the
 * defaults a new branch, or one with nothing stored, falls back to.
 */
import { CLASS_TIME_SLOTS } from "./status";

export type TimeSlot = { start: string; end: string };

export const DEFAULT_DAYS = [2, 3, 4, 5, 6];

export const BRANCH_DEFAULTS: Record<string, { days: number[]; slots: TimeSlot[] }> = {
  YGN: {
    days: [2, 3, 4, 5, 6],
    slots: [
      { start: "09:00", end: "09:50" },
      { start: "10:30", end: "11:20" },
      { start: "12:00", end: "12:50" },
      { start: "13:30", end: "14:20" },
      { start: "15:20", end: "16:10" },
      { start: "16:45", end: "17:35" },
    ],
  },
  MDY: { days: [1, 2, 3, 4, 5, 6], slots: CLASS_TIME_SLOTS },
  NPT: { days: [2, 3, 4, 5, 6], slots: CLASS_TIME_SLOTS },
};

export const ROOM_COLOURS: { name: string; colour: string }[] = [
  { name: "Blue", colour: "#3b82f6" },
  { name: "Yellow", colour: "#eab308" },
  { name: "Violet", colour: "#8b5cf6" },
  { name: "Green", colour: "#22c55e" },
  { name: "Indigo", colour: "#6366f1" },
  { name: "Orange", colour: "#f97316" },
];

function isSlotList(v: unknown): v is TimeSlot[] {
  return Array.isArray(v) && v.every((s) => s && typeof s.start === "string" && typeof s.end === "string");
}

function isDayList(v: unknown): v is number[] {
  return Array.isArray(v) && v.every((d) => Number.isInteger(d) && d >= 0 && d <= 6);
}

/** The branch's operating days and slots, falling back to the global setting / standard slots. */
export function branchSchedule(
  branch: { short?: string | null; operatingDays?: unknown; timeSlots?: unknown },
  globalDays: number[] = DEFAULT_DAYS
): { days: number[]; slots: TimeSlot[] } {
  const fallback = (branch.short && BRANCH_DEFAULTS[branch.short]) || { days: globalDays, slots: CLASS_TIME_SLOTS };
  const days = isDayList(branch.operatingDays) && branch.operatingDays.length ? branch.operatingDays : fallback.days;
  const slots = isSlotList(branch.timeSlots) && branch.timeSlots.length ? branch.timeSlots : fallback.slots;
  return { days: [...days].sort((a, b) => a - b), slots: [...slots].sort((a, b) => a.start.localeCompare(b.start)) };
}

/** "HH:MM" -> minutes past midnight. */
export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(min: number): string {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

/** Checks a slot list: valid "HH:MM", each slot 50 minutes, no overlaps. (The client's own YGN
 *  timetable has a 35-minute gap before its last slot, so the break isn't a hard minimum.) */
export function validateSlots(slots: TimeSlot[]): string | null {
  const re = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!slots.length) return "Add at least one time slot.";
  const sorted = [...slots].sort((a, b) => a.start.localeCompare(b.start));
  for (const s of sorted) {
    if (!re.test(s.start) || !re.test(s.end)) return `"${s.start}–${s.end}" isn't a valid time (use 24-hour HH:MM).`;
    if (toMinutes(s.end) - toMinutes(s.start) !== 50) return `${s.start}–${s.end} isn't a 50-minute class.`;
  }
  for (let i = 1; i < sorted.length; i++) {
    if (toMinutes(sorted[i].start) < toMinutes(sorted[i - 1].end)) return `${sorted[i - 1].start} and ${sorted[i].start} overlap.`;
  }
  return null;
}

/** Builds `count` 50-minute slots from `firstStart`, with `breakMinutes` between them. */
export function generateSlots(firstStart: string, count: number, breakMinutes: number): TimeSlot[] {
  const out: TimeSlot[] = [];
  let t = toMinutes(firstStart);
  for (let i = 0; i < count; i++) {
    out.push({ start: fromMinutes(t), end: fromMinutes(t + 50) });
    t += 50 + breakMinutes;
  }
  return out;
}

const PALETTE = ["#e11d48", "#2563eb", "#16a34a", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#65a30d", "#ea580c", "#4f46e5", "#0d9488", "#9333ea"];

/** An instructor's timetable colour — their chosen one, else a stable colour derived from their id. */
export function instructorColour(u: { id: string; timetableColor?: string | null }): string {
  if (u.timetableColor) return u.timetableColor;
  let h = 0;
  for (const ch of u.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length];
}

/** "Tr Htet Shein Myat Noe" with nickname "Shein" -> "Shein"; without one, the name minus "Tr ". */
export function teacherNick(u: { name: string; nickname?: string | null }): string {
  return u.nickname?.trim() || u.name.replace(/^Tr\.?\s+/i, "");
}
