import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { TONE_BADGE, type Tone } from "./tones"

/** Titled content card. `flush` drops the body padding - use it around tables. */
export function SectionCard({
  title,
  hint,
  action,
  flush,
  icon,
  tint = "orange",
  accent,
  className,
  id,
  children,
}: {
  title?: ReactNode
  hint?: ReactNode
  action?: ReactNode
  flush?: boolean
  icon?: React.ElementType
  tint?: Tone
  accent?: Tone
  className?: string
  id?: string
  children: ReactNode
}) {
  const Icon = icon
  const accentCls: Record<Tone, string> = {
    green: "border-l-emerald-500",
    amber: "border-l-amber-500",
    red: "border-l-red-500",
    blue: "border-l-blue-500",
    violet: "border-l-violet-500",
    pink: "border-l-pink-500",
    gold: "border-l-yellow-500",
    coral: "border-l-orange-500",
    orange: "border-l-orange-500",
    slate: "border-l-slate-400",
    sage: "border-l-emerald-500",
  }
  return (
    <section
      id={id}
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-xs",
        accent && "border-l-4",
        accent && accentCls[accent],
        className
      )}
    >
      {title && (
        <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
          <div className="flex items-center gap-3">
            {Icon && (
              <span className={cn("inline-flex size-8 items-center justify-center rounded-md", TONE_BADGE[tint])}>
                <Icon className="size-4" />
              </span>
            )}
            <div>
              <div className="text-sm font-semibold text-foreground">{title}</div>
              {hint && <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>}
            </div>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={cn(!flush && "p-4")}>{children}</div>
    </section>
  )
}
