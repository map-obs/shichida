/* eslint-disable react-refresh/only-export-components */
import { useEffect, useState, type ReactNode } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useDebounce } from "@/hooks/use-debounce"
import { cn } from "@/lib/utils"

/** One compact toolbar row above a table: search box, dropdown filters, then `end` content
 *  (counts, actions) pushed to the right. Wraps on narrow screens. */
export function FilterBar({
  children,
  end,
  className,
}: {
  children: ReactNode
  end?: ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {children}
      {end && (
        <div className="ml-auto flex flex-wrap items-center gap-2">{end}</div>
      )}
    </div>
  )
}

export type FilterOption = {
  value: string
  label: ReactNode
  /** Shown after the label, e.g. a count. */
  hint?: ReactNode
}

/** Sentinel for the "All" choice — Radix Select items can't use an empty string. */
export const ALL = "__all__"

/** A single-select dropdown filter (replaces a row of chips). `value` of undefined/""/ALL
 *  means "All". The trigger shows "<label>: <choice>" so the filter stays readable when closed. */
export function FilterSelect({
  label,
  value,
  options,
  onChange,
  allLabel = "All",
  includeAll = true,
  className,
}: {
  label: string
  value: string | undefined | null
  options: FilterOption[]
  onChange: (value: string | undefined) => void
  allLabel?: string
  includeAll?: boolean
  className?: string
}) {
  const current = value ? value : ALL
  const active = current !== ALL
  const selected = options.find((o) => o.value === current)
  return (
    <Select
      value={current}
      onValueChange={(v) => onChange(v === ALL ? undefined : v)}
    >
      <SelectTrigger
        size="sm"
        aria-label={label}
        className={cn(
          "h-9 min-w-[8.5rem] gap-1.5 bg-card text-sm",
          active && "border-primary bg-accent font-medium",
          className
        )}
      >
        <span className="text-muted-foreground">{label}:</span>
        <SelectValue>
          {active ? (selected?.label ?? current) : allLabel}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {includeAll && <SelectItem value={ALL}>{allLabel}</SelectItem>}
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            <span>{o.label}</span>
            {o.hint !== undefined && (
              <span className="ml-auto pl-3 text-xs text-muted-foreground">
                {o.hint}
              </span>
            )}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

/** Debounced search box. Calls `onChange` 300ms after typing stops (and immediately on clear). */
export function SearchInput({
  value,
  onChange,
  placeholder = "Search…",
  className,
}: {
  value: string | undefined | null
  onChange: (value: string | undefined) => void
  placeholder?: string
  className?: string
}) {
  const [text, setText] = useState(value ?? "")
  const debounced = useDebounce(text, 300)

  // Follow outside changes (back/forward, "clear filters").
  useEffect(() => {
    setText(value ?? "")
  }, [value])

  useEffect(() => {
    const next = debounced.trim() || undefined
    if (next !== (value || undefined)) onChange(next)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- fire only when the debounced text changes
  }, [debounced])

  return (
    <div className={cn("relative w-full sm:w-64", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        className="h-9 bg-card pr-8 pl-8"
        aria-label={placeholder}
      />
      {text && (
        <button
          type="button"
          onClick={() => {
            setText("")
            onChange(undefined)
          }}
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  )
}

/** Case-insensitive "every word appears somewhere in these fields" match for client-side search. */
export function matchesSearch(
  q: string | undefined | null,
  ...fields: (string | number | null | undefined)[]
): boolean {
  if (!q) return true
  const hay = fields
    .filter((f) => f !== null && f !== undefined)
    .join(" ")
    .toLowerCase()
  const digits = hay.replace(/\D/g, "")
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => hay.includes(w) || (/^\d+$/.test(w) && digits.includes(w)))
}

/** A date range as YYYY-MM-DD strings (either end may be open). */
export type DateRange = { from?: string; to?: string }

const DATE_PRESETS = [
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "month", label: "This month" },
  { value: "lastMonth", label: "Last month" },
  { value: "custom", label: "Custom range…" },
] as const
type DatePreset = (typeof DATE_PRESETS)[number]["value"]

/** Today in Yangon as YYYY-MM-DD (the school's calendar day, whatever the browser's zone). */
function yangonToday(): Date {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Yangon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(new Date())
    .split("-")
    .map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}
const iso = (d: Date) => d.toISOString().slice(0, 10)
const shift = (d: Date, days: number) =>
  new Date(d.getTime() + days * 86_400_000)

/** The range a preset stands for (custom keeps whatever was typed). */
export function presetRange(preset: DatePreset): DateRange {
  const today = yangonToday()
  const y = today.getUTCFullYear()
  const m = today.getUTCMonth()
  switch (preset) {
    case "today":
      return { from: iso(today), to: iso(today) }
    case "yesterday":
      return { from: iso(shift(today, -1)), to: iso(shift(today, -1)) }
    case "7d":
      return { from: iso(shift(today, -6)), to: iso(today) }
    case "30d":
      return { from: iso(shift(today, -29)), to: iso(today) }
    case "month":
      return { from: iso(new Date(Date.UTC(y, m, 1))), to: iso(today) }
    case "lastMonth":
      return {
        from: iso(new Date(Date.UTC(y, m - 1, 1))),
        to: iso(new Date(Date.UTC(y, m, 0))),
      }
    default:
      return {}
  }
}

/**
 * Date filter for a toolbar: a dropdown of quick ranges (Today, Last 7 days, This month…) plus
 * "Custom range" with From / To pickers. `onChange(undefined)` = any date.
 */
export function DateRangeFilter({
  label = "Date",
  value,
  onChange,
}: {
  label?: string
  value: DateRange | undefined
  onChange: (range: DateRange | undefined) => void
}) {
  const [preset, setPreset] = useState<DatePreset | undefined>(() => {
    if (!value?.from && !value?.to) return undefined
    const hit = DATE_PRESETS.find(
      (p) =>
        p.value !== "custom" &&
        presetRange(p.value).from === value.from &&
        presetRange(p.value).to === value.to
    )
    return hit?.value ?? "custom"
  })
  return (
    <>
      <FilterSelect
        label={label}
        value={preset}
        allLabel="Any date"
        onChange={(v) => {
          const p = v as DatePreset | undefined
          setPreset(p)
          if (!p) onChange(undefined)
          else if (p !== "custom") onChange(presetRange(p))
          else onChange(value ?? {})
        }}
        options={DATE_PRESETS.map((p) => ({ value: p.value, label: p.label }))}
      />
      {preset === "custom" && (
        <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
          <Input
            type="date"
            aria-label={`${label} from`}
            className="h-9 w-[9.5rem] bg-card"
            value={value?.from ?? ""}
            max={value?.to || undefined}
            onChange={(e) =>
              onChange({ ...value, from: e.target.value || undefined })
            }
          />
          to
          <Input
            type="date"
            aria-label={`${label} to`}
            className="h-9 w-[9.5rem] bg-card"
            value={value?.to ?? ""}
            min={value?.from || undefined}
            onChange={(e) =>
              onChange({ ...value, to: e.target.value || undefined })
            }
          />
        </span>
      )}
    </>
  )
}

/** The Yangon calendar day (YYYY-MM-DD) of a value. Date-only values arrive as UTC midnight and
 *  are taken as-is; real timestamps are converted to Asia/Yangon first. */
function yangonDay(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date
  if (Number.isNaN(d.getTime())) return String(date).slice(0, 10)
  if (
    d.getUTCHours() === 0 &&
    d.getUTCMinutes() === 0 &&
    d.getUTCSeconds() === 0
  ) {
    return d.toISOString().slice(0, 10)
  }
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Yangon",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d)
}

/** Whether a date (ISO string or Date) falls inside `range` — compared by Yangon calendar day. */
export function inDateRange(
  date: string | Date | null | undefined,
  range: DateRange | undefined
): boolean {
  if (!range || (!range.from && !range.to)) return true
  if (!date) return false
  const day = yangonDay(date)
  if (range.from && day < range.from) return false
  if (range.to && day > range.to) return false
  return true
}
