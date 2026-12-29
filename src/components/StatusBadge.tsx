import { cn } from "@/lib/utils"
import { displayCode, STATUS_STYLE } from "@/lib/status"
import { TONE_BADGE, TONE_DOT, toneOf, type Tone } from "./tones"

/** A status pill. */
export function StatusBadge({
  text,
  style,
  className,
}: {
  text: string
  style?: string | Tone
  className?: string
}) {
  const label = displayCode(text)
  const tone = toneOf(style ?? STATUS_STYLE[text] ?? STATUS_STYLE[label])
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap",
        TONE_BADGE[tone],
        className
      )}
    >
      <span className={cn("size-1.5 rounded-full", TONE_DOT[tone])} />
      {label}
    </span>
  )
}
