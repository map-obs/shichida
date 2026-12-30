"use client"

import { useParams } from "next/navigation"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { EmptyState, SectionCard } from "@/components/SectionCard"
import { StatTile } from "@/components/StatTile"
import { StatusBadge } from "@/components/StatusBadge"
import { LinkButton } from "@/components/LinkButton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { KeyValue, ListRow } from "@/feature/students/components/KeyValue"
import { DOW_NAMES, fmtDateOnly, fmtShort, nameWithNick } from "@/lib/format"
import { monthLabel } from "@/lib/month"
import { ChecklistRate, StageBadge } from "../components/TeacherBits"
import { MeetingsCard } from "../components/MeetingsCard"
import { ROLE_LABEL, stars } from "../utils/teacher-utils"
import { getMockTeacher } from "../mock-data"
import type { TeacherDetail } from "../types"

export default function TeacherDetailPage() {
  const { id = "" } = useParams<{ id: string }>()
  const d = getMockTeacher(id)
  const t = d?.teacher
  return (
    <>
      <AppHeader
        title={t ? nameWithNick(t.name, t.nickname) : "Instructor"}
        subtitle={
          t
            ? [ROLE_LABEL[t.role], t.branchName, t.shortCode]
                .filter(Boolean)
                .join(" · ")
            : undefined
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <LinkButton href="/teachers">All instructors</LinkButton>
          </div>
        }
      />
      <PageBody>
        {!d ? (
          <SectionCard title="Instructor">
            <EmptyState title="Instructor not found" />
          </SectionCard>
        ) : (
          <Detail d={d} />
        )}
      </PageBody>
    </>
  )
}

function Detail({ d }: { d: TeacherDetail }) {
  const t = d.teacher
  const e = t.latestEvaluation
  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatTile
          label="Classes"
          value={t.classCount}
          foot={t.todayClasses ? `${t.todayClasses} today` : "None today"}
          kind="calm"
        />
        <StatTile
          label="Students"
          value={t.studentCount}
          foot="In their classes"
          kind="calm"
        />
        <StatTile
          label="Checklist"
          value={
            t.checklist.rate === null ? "—" : `${Math.round(t.checklist.rate)}%`
          }
          foot={`${monthLabel(d.checklistMonth)} · ${t.checklist.submitted} of ${t.checklist.attended}`}
          kind={
            t.checklist.rate !== null && t.checklist.rate < 90
              ? "alarm"
              : "calm"
          }
        />
        <StatTile
          label="Reports not shared"
          value={t.reportsNotShared}
          foot="Completed, not yet with the parent"
          kind={t.reportsNotShared ? "urgent" : "calm"}
        />
        <StatTile
          label="Overdue meetings"
          value={t.overdueMeetings}
          foot="Parent-Teacher Meetings"
          kind={t.overdueMeetings ? "alarm" : "calm"}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <SectionCard
            title="Classes"
            hint={`${t.classCount} class${t.classCount === 1 ? "" : "es"} · ${t.studentCount} students`}
            flush
          >
            {t.classes.length ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Class</TableHead>
                      <TableHead>Day &amp; time</TableHead>
                      <TableHead>Age group · room</TableHead>
                      <TableHead>Students</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {t.classes.map((c) => (
                      <TableRow key={c.id}>
                        <TableCell className="font-semibold">{c.label}</TableCell>
                        <TableCell>
                          {DOW_NAMES[c.day]} {c.start}–{c.end}{" "}
                          {c.meetsToday && (
                            <StatusBadge text="Today" style="b-blue" />
                          )}
                        </TableCell>
                        <TableCell>
                          {c.ageGroup} · {c.room}
                        </TableCell>
                        <TableCell>{c.students}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="p-4">
                <EmptyState title="No classes assigned" />
              </div>
            )}
          </SectionCard>

          <SectionCard
            title="Reports not shared"
            hint="Completed progress reports still waiting for approval or the parent discussion"
            flush
          >
            {d.reports.length ? (
              d.reports.map((r) => (
                <ListRow key={r.id}>
                  <div className="text-sm font-semibold">{r.studentName}</div>
                  <div className="text-xs text-muted-foreground">
                    Session {r.session} · {fmtShort(r.date)} ·{" "}
                    {r.approved
                      ? "approved, not shared"
                      : "waiting for approval"}
                  </div>
                </ListRow>
              ))
            ) : (
              <div className="p-4">
                <EmptyState title="Nothing waiting" />
              </div>
            )}
          </SectionCard>

          <MeetingsCard
            title="Overdue parent meetings"
            rows={d.overdueMeetings}
            empty="No overdue meetings"
          />
        </div>

        <div className="space-y-4">
          <SectionCard title="Profile & contact">
            <KeyValue
              rows={[
                { label: "Name", value: t.name },
                { label: "Myanmar name", value: t.nameMm, show: !!t.nameMm },
                { label: "Nickname", value: t.nickname, show: !!t.nickname },
                {
                  label: "Short code",
                  value: t.shortCode,
                  show: !!t.shortCode,
                },
                { label: "Job title", value: t.title ?? ROLE_LABEL[t.role] },
                {
                  label: "Email",
                  value: (
                    <a href={`mailto:${t.email}`} className="hover:underline">
                      {t.email}
                    </a>
                  ),
                },
                { label: "Branch", value: t.branchName ?? "—" },
                {
                  label: "Joined",
                  value: t.joinDate ? fmtDateOnly(t.joinDate) : "Not set",
                },
                {
                  label: "Assigned HI",
                  value: t.assignedHiName ?? "—",
                  show: t.role === "INSTRUCTOR",
                },
              ]}
            />
          </SectionCard>

          <SectionCard title="Development">
            <div className="space-y-3">
              <StageBadge t={t} />
              <KeyValue
                rows={[
                  { label: "Star level", value: stars(t.starLevel) },
                  {
                    label: "Employment month",
                    value: t.employmentMonth ?? "—",
                  },
                  {
                    label: "This month's target",
                    value: t.currentTarget ?? "—",
                  },
                  {
                    label: "Latest evaluation",
                    value: e ? (
                      <span className="text-primary">
                        {"★".repeat(e.level)}{" "}
                        {e.status === "OPEN"
                          ? "open"
                          : `${e.pctA ?? 0}% A${e.met === null ? "" : e.met ? " · met" : " · not met"}`}
                      </span>
                    ) : (
                      "—"
                    ),
                  },
                  {
                    label: "Checklist",
                    value: <ChecklistRate c={t.checklist} />,
                  },
                ]}
              />
            </div>
          </SectionCard>

          <SectionCard
            title="Lesson observations"
            hint={
              t.lastObservedOn
                ? `Last ${fmtShort(t.lastObservedOn)}`
                : "None yet"
            }
            flush
          >
            {d.observations.length ? (
              d.observations.map((o) => (
                <ListRow key={o.id}>
                  <div className="text-sm font-semibold">
                    {fmtShort(o.observedOn)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {o.total ?? "—"}/{o.max}
                    {o.band ? ` · ${o.band}` : ""} ·{" "}
                    {o.status === "DRAFT" ? "draft" : o.status.toLowerCase()}
                  </div>
                </ListRow>
              ))
            ) : (
              <div className="p-4">
                <EmptyState title="No observations yet" />
              </div>
            )}
          </SectionCard>
        </div>
      </div>
    </>
  )
}
