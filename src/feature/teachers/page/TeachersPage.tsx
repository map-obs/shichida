"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { Search, X } from "lucide-react"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { SectionCard, EmptyState } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { DataPagination } from "@/components/DataPagination"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useSearchParams } from "@/lib/use-search-params"
import { fmtDateOnlyShort, nameWithNick } from "@/lib/format"
import { monthLabel } from "@/lib/month"
import { useProfile } from "@/feature/profile/hooks/useProfile"
import { ChecklistRate, Count, StageBadge } from "../components/TeacherBits"
import { PROBATION_LABEL, ROLE_LABEL, needsFollowUp } from "../utils/teacher-utils"
import { MOCK_TEACHER_DIRECTORY } from "../mock-data"
import type { TeacherRow } from "../types"

const ROLE_OPTIONS = [
  { value: "INSTRUCTOR", label: "Instructor" },
  { value: "HI", label: "Head Instructor" },
] as const

export default function TeachersPage() {
  return (
    <>
      <AppHeader
        title="Instructors"
        subtitle="Every instructor and Head Instructor in your branch: contact, classes, development and follow-ups."
      />
      <PageBody>
        <List />
      </PageBody>
    </>
  )
}

function List() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get("q")?.trim() ?? ""
  const role = searchParams.get("role") ?? ""
  const stage = searchParams.get("stage") ?? ""
  const show = searchParams.get("show") ?? ""
  const [draft, setDraft] = useState(q)
  const page = Math.max(1, Number(searchParams.get("page") || 1))
  const limit = Math.max(1, Number(searchParams.get("limit") || 20))

  // Keep the search box in sync when the URL's `q` changes (back/forward, cleared filter).
  const [prevQ, setPrevQ] = useState(q)
  if (prevQ !== q) {
    setPrevQ(q)
    setDraft(q)
  }

  const setParam = useCallback((key: "q" | "role" | "stage" | "show", value?: string) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous)
      if (value) next.set(key, value)
      else next.delete(key)
      next.delete("page")
      return next
    }, { replace: true })
  }, [setSearchParams])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = draft.trim() || undefined
      if (next !== (q || undefined)) setParam("q", next)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [draft, q, setParam])

  const data = MOCK_TEACHER_DIRECTORY
  const allRows = MOCK_TEACHER_DIRECTORY.rows

  const stages = useMemo(
    () => [...new Set(allRows.map((t) => t.stageStatus).filter(Boolean))] as string[],
    [allRows]
  )

  const rows = useMemo(() => {
    const words = q.toLocaleLowerCase().split(/\s+/).filter(Boolean)
    return allRows.filter((t) => {
      const haystack = [t.name, t.nameMm, t.nickname, t.shortCode, t.email]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase()
      const matchesSearch = words.every((w) => haystack.includes(w))
      return (
        matchesSearch &&
        (!role || t.role === role) &&
        (!stage || t.stageStatus === stage) &&
        (show !== "followUp" || needsFollowUp(t)) &&
        (show !== "noJoinDate" || !t.joinDate)
      )
    })
  }, [allRows, q, role, stage, show])

  const missingJoin = data.rows.filter((t) => !t.joinDate).length
  const followUps = data.rows.filter(needsFollowUp).length

  const totalPages = Math.ceil(rows.length / limit)
  const safePage = Math.min(page, Math.max(totalPages, 1))
  const pageRows = rows.slice((safePage - 1) * limit, safePage * limit)
  const meta = { total: rows.length, page: safePage, limit, totalPages }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Search name, nickname, code or email"
            className="h-9 bg-card pr-8 pl-8"
            aria-label="Search name, nickname, code or email"
          />
          {draft && (
            <button
              type="button"
              onClick={() => { setDraft(""); setParam("q") }}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
        <Select value={role || "ALL"} onValueChange={(v) => setParam("role", v === "ALL" ? undefined : v)}>
          <SelectTrigger size="sm" aria-label="Role" className={`h-9 min-w-[10rem] gap-1.5 bg-card text-sm ${role ? "border-primary bg-accent font-medium" : ""}`}>
            <span className="text-muted-foreground">Role:</span>
            <SelectValue>{role ? ROLE_LABEL[role as TeacherRow["role"]] : `All · ${data.rows.length}`}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All · {data.rows.length}</SelectItem>
            {ROLE_OPTIONS.map((r) => (
              <SelectItem key={r.value} value={r.value}>
                <span>{r.label}</span>
                <span className="ml-auto pl-3 text-xs text-muted-foreground">
                  {data.rows.filter((t) => t.role === r.value).length}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={stage || "ALL"} onValueChange={(v) => setParam("stage", v === "ALL" ? undefined : v)}>
          <SelectTrigger size="sm" aria-label="Stage" className={`h-9 min-w-[10rem] gap-1.5 bg-card text-sm ${stage ? "border-primary bg-accent font-medium" : ""}`}>
            <span className="text-muted-foreground">Stage:</span>
            <SelectValue>{stage || "All stages"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All stages</SelectItem>
            {stages.map((s) => (
              <SelectItem key={s} value={s}>
                <span>{s}</span>
                <span className="ml-auto pl-3 text-xs text-muted-foreground">
                  {data.rows.filter((t) => t.stageStatus === s).length}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={show || "ALL"} onValueChange={(v) => setParam("show", v === "ALL" ? undefined : v)}>
          <SelectTrigger size="sm" aria-label="Show" className={`h-9 min-w-[10rem] gap-1.5 bg-card text-sm ${show ? "border-primary bg-accent font-medium" : ""}`}>
            <span className="text-muted-foreground">Show:</span>
            <SelectValue>
              {show === "followUp" ? "Needs follow-up" : show === "noJoinDate" ? "Join date missing" : "Everyone"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Everyone</SelectItem>
            <SelectItem value="followUp">
              <span>Needs follow-up</span>
              <span className="ml-auto pl-3 text-xs text-muted-foreground">{followUps}</span>
            </SelectItem>
            <SelectItem value="noJoinDate">
              <span>Join date missing</span>
              <span className="ml-auto pl-3 text-xs text-muted-foreground">{missingJoin}</span>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      {missingJoin > 0 && show !== "noJoinDate" && (
        <p className="text-xs text-muted-foreground">
          {missingJoin} of {data.rows.length} instructors have no join date, so
          their stage, targets and evaluations can't start.{" "}
          <button
            type="button"
            className="text-primary underline"
            onClick={() => setParam("show", "noJoinDate")}
          >
            Show them
          </button>
        </p>
      )}
      <SectionCard
        title="Teaching team"
        hint={`${rows.length} instructor${rows.length === 1 ? "" : "s"} · checklist for ${monthLabel(data.checklistMonth)}`}
        flush
      >
        {rows.length === 0 ? (
          <div className="p-4">
            <EmptyState title="No instructors match" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Instructor</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead>Classes</TableHead>
                  <TableHead>Star &amp; stage</TableHead>
                  <TableHead>Latest evaluation</TableHead>
                  <TableHead>Last observed</TableHead>
                  <TableHead>Checklist</TableHead>
                  <TableHead>Reports not shared</TableHead>
                  <TableHead>Overdue meetings</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pageRows.map((t) => (
                  <Row key={t.id} t={t} />
                ))}
              </TableBody>
            </Table>
          </div>
        )}
        {rows.length > 10 && <DataPagination meta={meta} />}
      </SectionCard>
    </>
  )
}

function Row({ t }: { t: TeacherRow }) {
  // Assign HI is for the people who manage the branch (CM) and head office.
  const { data: profile } = useProfile()
  const roleName = (profile?.role?.name ?? "").toUpperCase().replace(/[\s-]+/g, "_")
  const warnHi = ["CENTER_MANAGER", "CEO", "CO", "ADMIN"].includes(roleName)
  const href = `/teachers/${t.id}`
  const e = t.latestEvaluation
  return (
    <TableRow className="cursor-pointer">
      <TableCell className="font-semibold">
        <Link href={href} className="block">
          {nameWithNick(t.name, t.nickname)}
          {t.nameMm && (
            <div className="text-xs font-normal text-muted-foreground">
              {t.nameMm}
            </div>
          )}
          <div className="text-xs font-normal text-muted-foreground">
            {ROLE_LABEL[t.role]}
            {t.shortCode ? ` · ${t.shortCode}` : ""}
            {t.branchName ? ` · ${t.branchName}` : ""}
          </div>
        </Link>
      </TableCell>
      <TableCell className="text-muted-foreground">
        <a href={`mailto:${t.email}`} className="hover:underline">
          {t.email}
        </a>
      </TableCell>
      <TableCell className="text-muted-foreground">
        {t.joinDate ? fmtDateOnlyShort(t.joinDate) : "—"}
        {t.employmentMonth ? (
          <div className="text-xs">Month {t.employmentMonth}</div>
        ) : null}
      </TableCell>
      <TableCell>
        <Link href={href} className="block">
          {t.classCount} class{t.classCount === 1 ? "" : "es"}
          <div className="text-xs text-muted-foreground">
            {t.studentCount} students
            {t.todayClasses ? ` · ${t.todayClasses} today` : ""}
          </div>
        </Link>
      </TableCell>
      <TableCell>
        <StageBadge t={t} />
        {t.probation.outcome && (
          <div className="mt-0.5">
            <StatusBadge
              text={`${PROBATION_LABEL[t.probation.outcome] ?? t.probation.outcome}${t.probation.approvedAt ? "" : " · awaiting CM"}`}
              style={t.probation.approvedAt ? "b-green" : "b-amber"}
            />
          </div>
        )}
        {warnHi && t.needsHi && (
          <Link href={`/teachers/${t.id}`} className="mt-0.5 block">
            <StatusBadge text="Assign HI" style="b-amber" />
          </Link>
        )}
        {t.currentTarget && (
          <div className="mt-0.5 text-xs text-muted-foreground">
            Target {t.currentTarget}
          </div>
        )}
      </TableCell>
      <TableCell>
        {e ? (
          <span className="hover:underline">
            {"★".repeat(e.level)} {e.pctA !== null ? `${e.pctA}% A` : ""}
            <div>
              {e.status === "OPEN" ? (
                <StatusBadge text="Open" style="b-amber" />
              ) : e.met === null ? null : e.met ? (
                <StatusBadge text="Met" style="b-green" />
              ) : (
                <StatusBadge text="Not met" style="b-red" />
              )}
            </div>
          </span>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
      </TableCell>
      <TableCell className="text-muted-foreground">
        {t.lastObservedOn ? fmtDateOnlyShort(t.lastObservedOn) : "Not yet"}
      </TableCell>
      <TableCell>
        <ChecklistRate c={t.checklist} />
      </TableCell>
      <TableCell>
        <Count n={t.reportsNotShared} tone="b-amber" />
      </TableCell>
      <TableCell>
        <Count n={t.overdueMeetings} tone="b-red" />
      </TableCell>
    </TableRow>
  )
}
