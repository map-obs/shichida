import { EmptyState, SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { fmtDateOnly } from "@/lib/format"
import type { TeacherMeetingRow } from "../types"

/** Parent-Teacher Meetings due / overdue for one instructor. */
export function MeetingsCard({
  title,
  rows,
  empty = "No meetings waiting",
}: {
  title: string
  rows: TeacherMeetingRow[]
  empty?: string
}) {
  return (
    <SectionCard title={title} flush>
      {rows.length ? (
        <ul className="divide-y divide-border">
          {rows.map((m) => (
            <li key={m.taskId} className="flex min-h-12 items-center gap-3 px-4 py-2.5">
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">
                  {m.studentName}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  Class {m.classLabel}
                  {m.instructorName ? ` · ${m.instructorName}` : ""}{" "}
                  · due {fmtDateOnly(m.dueDate)}
                </div>
              </div>
              <StatusBadge
                text={m.state === "overdue" ? "Overdue" : "Due"}
                style={m.state === "overdue" ? "b-red" : "b-amber"}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="p-4">
          <EmptyState title={empty} />
        </div>
      )}
    </SectionCard>
  )
}
