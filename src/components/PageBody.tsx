import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** The scrollable content area under an AppHeader. */
export function PageBody({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <main className={cn("flex-1 space-y-4 p-4 md:p-6", className)}>
      {children}
    </main>
  )
}
