import type { ReactNode } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const KIND: Record<string, string> = {
  urgent: "border-l-4 border-l-brand-orange",
  alarm: "border-l-4 border-l-brand-red",
  calm: "border-l-4 border-l-brand-green",
}

/** A KPI tile: label, big value, optional footnote; links when `href` is set. */
export function StatTile({
  label,
  value,
  foot,
  kind,
  href,
}: {
  label: ReactNode
  value: ReactNode
  foot?: ReactNode
  kind?: "urgent" | "calm" | "alarm"
  href?: string
}) {
  const cls = cn(
    "block rounded-xl border border-border bg-card p-4 shadow-xs transition-colors",
    kind && KIND[kind],
    href && "hover:border-primary"
  )
  const body = (
    <>
      <div className="text-xs font-medium text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-bold text-foreground">{value}</div>
      {foot && <div className="mt-1 text-xs text-muted-foreground">{foot}</div>}
    </>
  )
  return href ? (
    <Link href={href} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  )
}
