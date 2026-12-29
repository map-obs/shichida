/** Brand tones shared by badges, tiles, cards and charts. */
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
  green: "bg-emerald-100 text-emerald-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
  blue: "bg-blue-100 text-blue-700",
  violet: "bg-violet-100 text-violet-700",
  pink: "bg-pink-100 text-pink-700",
  gold: "bg-yellow-100 text-yellow-700",
  coral: "bg-orange-100 text-orange-700",
  orange: "bg-orange-100 text-orange-700",
  slate: "bg-slate-100 text-slate-700",
  sage: "bg-emerald-100 text-emerald-700",
}

export const TONE_DOT: Record<Tone, string> = {
  green: "bg-emerald-500",
  amber: "bg-amber-500",
  red: "bg-red-500",
  blue: "bg-blue-500",
  violet: "bg-violet-500",
  pink: "bg-pink-500",
  gold: "bg-yellow-500",
  coral: "bg-orange-500",
  orange: "bg-orange-500",
  slate: "bg-slate-500",
  sage: "bg-emerald-500",
}

export function toneOf(value?: string | Tone): Tone {
  const tones: Tone[] = [
    "green","amber","red","blue","violet","pink","gold","coral","orange","slate","sage",
  ]
  if (value && tones.includes(value as Tone)) return value as Tone
  if (value && value.startsWith("b-")) {
    const t = value.slice(2) as Tone
    if (tones.includes(t)) return t
  }
  return "slate"
}
