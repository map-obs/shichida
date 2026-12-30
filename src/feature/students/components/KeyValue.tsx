import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** A label / value list. Rows with `show === false` are skipped. */
export function KeyValue({
  rows,
  className,
}: {
  rows: { label: ReactNode; value: ReactNode; show?: boolean }[]
  className?: string
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[minmax(8rem,auto)_1fr]",
        className
      )}
    >
      {rows
        .filter((r) => r.show !== false)
        .map((r, i) => (
          <div key={i} className="contents">
            <dt className="text-muted-foreground">{r.label}</dt>
            <dd className="mb-1 text-foreground sm:mb-0">{r.value}</dd>
          </div>
        ))}
    </dl>
  )
}

/** A two-line list row. */
export function ListRow({
  children,
  aside,
  className,
}: {
  children: ReactNode
  aside?: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 border-b border-border px-4 py-3 last:border-b-0",
        className
      )}
    >
      <div className="min-w-0 flex-1">{children}</div>
      {aside}
    </div>
  )
}

/** A progress bar. */
export function MiniBar({
  pct,
  className,
  barClassName = "bg-primary",
}: {
  pct: number
  className?: string
  barClassName?: string
}) {
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-muted", className)}>
      <div
        className={cn("h-full rounded-full", barClassName)}
        style={{ width: `${Math.min(Math.max(pct, 0), 100)}%` }}
      />
    </div>
  )
}
