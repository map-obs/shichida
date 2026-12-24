import Link from "next/link"
import type { ReactNode } from "react"

// Visual primitives cloned from the v2 dashboard design (app/globals.css),
// expressed with this app's Tailwind theme + brand tokens.

const CARD_SHADOW =
  "shadow-[0_1px_2px_rgba(36,26,18,0.06),0_4px_14px_rgba(36,26,18,0.05)]"
const CARD_CLS = `rounded-[12px] border border-border bg-card ${CARD_SHADOW}`

export function PageHead({
  title,
  sub,
  actions,
}: {
  title: string
  sub?: string
  actions?: ReactNode
}) {
  return (
    <div className="mb-[18px] flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-[-0.01em]">{title}</h1>
        {sub && (
          <p className="mt-1 max-w-[70ch] text-[13.5px] text-muted-foreground">
            {sub}
          </p>
        )}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export function DashCard({
  title,
  hint,
  action,
  flush,
  children,
}: {
  title?: string
  hint?: string
  action?: ReactNode
  flush?: boolean
  children: ReactNode
}) {
  return (
    <section className={CARD_CLS}>
      {title && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3.5">
          <div>
            <h3 className="text-[14.5px] font-semibold">{title}</h3>
            {hint && (
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">
                {hint}
              </p>
            )}
          </div>
          {action}
        </div>
      )}
      <div className={flush ? "" : "p-4"}>{children}</div>
    </section>
  )
}

type TileKind = "urgent" | "calm" | "alarm"

const TILE_KIND_CLS: Record<TileKind, string> = {
  urgent: "border-l-[3px] border-l-brand-orange",
  calm: "border-l-[3px] border-l-brand-coral",
  alarm: "border-l-[3px] border-l-brand-red",
}

export function Tile({
  label,
  value,
  foot,
  kind,
  href,
}: {
  label: ReactNode
  value: ReactNode
  foot?: ReactNode
  kind?: TileKind
  href?: string
}) {
  const cls = `block w-full rounded-[12px] border border-border bg-card p-3.5 text-left transition-colors hover:border-brand-coral ${CARD_SHADOW} ${kind ? TILE_KIND_CLS[kind] : ""}`
  const body = (
    <>
      <div className="flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
        {label}
      </div>
      <div className="mt-1.5 text-[27px] leading-[1.15] font-semibold tracking-[-0.02em]">
        {value}
      </div>
      {foot && (
        <div className="mt-1 text-[12.2px] text-muted-foreground">{foot}</div>
      )}
    </>
  )
  if (href) {
    return (
      <Link href={href} className={cls}>
        {body}
      </Link>
    )
  }
  return <div className={cls}>{body}</div>
}

const BTN_CLS =
  "inline-flex items-center gap-1.5 rounded-[9px] border border-input bg-white px-3.5 py-2 text-[13.2px] font-medium text-foreground transition-colors hover:bg-secondary hover:border-brand-slate"

export function Btn({
  children,
  onClick,
  sm,
  type = "button",
}: {
  children: ReactNode
  onClick?: () => void
  sm?: boolean
  type?: "button" | "submit"
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${BTN_CLS} ${sm ? "px-2.5 py-1 text-[12.4px]" : ""}`}
    >
      {children}
    </button>
  )
}

/** Small link styled like v2's `.btn.sm`. */
export function BtnLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <Link
      href={href}
      className={`${BTN_CLS} px-2.5 py-1 text-[12.4px]`}
    >
      {children}
    </Link>
  )
}

/** v2 `.bar` progress track. tone: coral (default) | amber | green | red */
export function Bar({
  pct,
  tone = "coral",
}: {
  pct: number
  tone?: "coral" | "amber" | "green" | "red"
}) {
  const fill =
    tone === "amber"
      ? "bg-brand-orange"
      : tone === "green"
        ? "bg-brand-green"
        : tone === "red"
          ? "bg-brand-red"
          : "bg-brand-coral"
  return (
    <div className="h-[7px] w-full overflow-hidden rounded bg-brand-slate-soft">
      <i className={`block h-full rounded ${fill}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export const TH_CLS =
  "whitespace-nowrap border-b border-border bg-secondary px-3.5 py-2.5 text-left text-xs font-semibold text-muted-foreground"
export const TD_CLS = "border-b border-border px-3.5 py-3 align-middle"
/** Apply to <table> so the last body row has no bottom border (v2 `tbody tr:last-child td`). */
export const TABLE_CLS =
  "w-full border-collapse text-[13.2px] [&_tbody_tr:last-child_td]:border-b-0"
