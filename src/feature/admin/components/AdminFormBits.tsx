import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** The old `.note` / `.note.info` callout. */
export function Note({
  children,
  info,
  className,
}: {
  children: ReactNode
  info?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-lg px-3 py-2 text-sm",
        info
          ? "bg-brand-blue-soft text-brand-blue"
          : "bg-accent text-accent-foreground",
        className
      )}
    >
      {children}
    </div>
  )
}
