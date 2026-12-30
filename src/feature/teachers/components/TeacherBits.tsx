import { StatusBadge } from "@/components/StatusBadge"
import { MiniBar } from "@/feature/students/components/KeyValue"
import type { TeacherRow } from "../types"
import { stageTone, stars } from "../utils/teacher-utils"

export function StageBadge({ t }: { t: TeacherRow }) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span
        className={
          t.starLevel > 0
            ? "text-sm text-primary"
            : "text-sm text-muted-foreground"
        }
        title={`Star level ${t.starLevel}`}
      >
        {stars(t.starLevel)}
      </span>
      {t.stageStatus && (
        <StatusBadge text={t.stageStatus} style={stageTone(t.stageStatus)} />
      )}
      {t.behindTarget && <StatusBadge text="Behind target" style="b-red" />}
    </div>
  )
}

/** "92% · 23 of 25" (rate is already a percentage) with a bar; "—" when no one attended this month yet. */
export function ChecklistRate({ c }: { c: TeacherRow["checklist"] }) {
  if (c.rate === null || c.attended === 0)
    return <span className="text-muted-foreground">—</span>
  const pct = Math.round(c.rate)
  return (
    <div className="min-w-[96px]">
      <div className="flex items-center gap-2">
        <MiniBar
          className="w-14"
          pct={pct}
          barClassName={pct >= 70 ? "bg-primary" : "bg-destructive"}
        />
        <span className="text-sm font-semibold">{pct}%</span>
      </div>
      <div className="text-xs text-muted-foreground">
        {c.submitted} of {c.attended}
      </div>
    </div>
  )
}

export function Count({ n, tone }: { n: number; tone: string }) {
  return n ? (
    <StatusBadge text={String(n)} style={tone} />
  ) : (
    <span className="text-muted-foreground">0</span>
  )
}
