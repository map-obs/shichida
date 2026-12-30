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
    green: "border-l-brand-green",
    amber: "border-l-brand-amber",
    red: "border-l-brand-red",
    blue: "border-l-brand-blue",
    violet: "border-l-brand-violet",
    pink: "border-l-brand-pink",
    gold: "border-l-brand-gold",
    coral: "border-l-brand-coral",
    orange: "border-l-brand-orange",
    slate: "border-l-brand-slate",
    sage: "border-l-brand-green",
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

/** Empty-state block. */
export function EmptyState({
  title,
  children,
}: {
  title: string
  children?: ReactNode
}) {
  return (
    <div className="rounded-lg bg-muted/40 px-4 py-4 text-center">
      <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
      {children && (
        <div className="mt-1 text-xs text-muted-foreground">{children}</div>
      )}
    </div>
  )
}
