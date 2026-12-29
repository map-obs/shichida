import type { ReactNode } from "react"
import Link from "next/link"
import { BookOpen, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type ButtonVariant =
  | "default"
  | "outline"
  | "ghost"
  | "destructive"
  | "secondary"
  | "link"

export type ButtonAction = {
  type: "button"
  label: string
  onClick: () => void
  variant?: ButtonVariant
  icon?: ReactNode
}

export type DropdownAction = {
  type: "dropdown"
  label: string
  items: { label: string; onClick: () => void }[]
  variant?: ButtonVariant
  icon?: ReactNode
}

export type NoAction = { type: "none" }

export type HeaderAction = ButtonAction | DropdownAction | NoAction

// ── Component ─────────────────────────────────────────────────────────────────

type AppHeaderProps = {
  title: string
  subtitle?: ReactNode
  sub?: ReactNode
  showHowTo?: boolean
  actions?: ReactNode
  action?: HeaderAction
  total?: number
}

export function AppHeader({
  title,
  subtitle,
  sub,
  showHowTo = true,
  actions,
  action,
  total,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border bg-card px-4 py-4 md:px-6">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h1 className="truncate text-2xl font-semibold tracking-[-0.01em] text-foreground [font-family:var(--font-fredoka),Georgia,serif]">
            {title}
          </h1>
          {total !== undefined && total > 0 && (
            <span className="rounded-md bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-accent-foreground">
              {total}
            </span>
          )}
          {showHowTo && (
            <Link
              href="/guide"
              className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <BookOpen className="size-3.5" />
              How to
            </Link>
          )}
        </div>
        {(subtitle ?? sub) && (
          <p className="max-w-3xl text-[13.5px] text-muted-foreground">{subtitle ?? sub}</p>
        )}
      </div>

      {/* Right: action */}
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        {action && action.type !== "none" && (
          <>
            {action.type === "button" && (
              <Button
                size="sm"
                variant={action.variant ?? "default"}
                onClick={action.onClick}
              >
                {action.icon}
                {action.label}
              </Button>
            )}

            {action.type === "dropdown" && (
              <div className="flex items-center">
                <Button
                  size="sm"
                  onClick={action.items[0]?.onClick}
                  className="rounded-r-none"
                >
                  {action.icon}
                  {action.label}
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      size="sm"
                      variant={action.variant ?? "default"}
                      className="rounded-l-none border-l border-l-border/50 px-2"
                    >
                      <ChevronDown className="size-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {action.items.map((item) => (
                      <DropdownMenuItem key={item.label} onClick={item.onClick}>
                        {item.label}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </>
        )}
      </div>
    </header>
  )
}
