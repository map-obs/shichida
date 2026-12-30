/** Brand tones shared by badges, tiles, cards and charts. The old app's `b-<tone>` CSS classes
 *  (still used by STATUS_STYLE / ATT_META in lib/status.ts) map onto these. */
export type Tone =
  | "green"
  | "amber"
  | "red"
  | "blue"
  | "violet"
  | "pink"
  | "gold"
  | "coral"
  | "orange"
  | "slate"
  | "sage"

export const TONE_BADGE: Record<Tone, string> = {
  green: "bg-brand-green-soft text-brand-green",
  amber: "bg-brand-amber-soft text-brand-amber",
  red: "bg-brand-red-soft text-brand-red",
  blue: "bg-brand-blue-soft text-brand-blue",
  violet: "bg-brand-violet-soft text-brand-violet",
  pink: "bg-brand-pink-soft text-brand-pink",
  gold: "bg-brand-gold-soft text-brand-gold",
  coral: "bg-brand-coral-soft text-brand-coral",
  orange: "bg-brand-orange-soft text-brand-amber",
  slate: "bg-brand-slate-soft text-brand-slate",
  sage: "bg-brand-green-soft text-brand-green",
}

export const TONE_DOT: Record<Tone, string> = {
  green: "bg-brand-green",
  amber: "bg-brand-amber",
  red: "bg-brand-red",
  blue: "bg-brand-blue",
  violet: "bg-brand-violet",
  pink: "bg-brand-pink",
  gold: "bg-brand-gold",
  coral: "bg-brand-coral",
  orange: "bg-brand-orange",
  slate: "bg-brand-slate",
  sage: "bg-brand-green",
}

/** "b-green" → "green"; unknown → "slate". */
export function toneOf(cls: string | undefined | null): Tone {
  const t = (cls ?? "").replace(/^b-/, "") as Tone
  return t in TONE_BADGE ? t : "slate"
}
