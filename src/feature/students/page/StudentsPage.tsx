"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { Columns3, Rows3, Search, X } from "lucide-react"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { DataPagination } from "@/components/DataPagination"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useSearchParams } from "@/lib/use-search-params"
import { fmtPhone } from "@/lib/phone"
import { MOCK_STUDENTS } from "../mock-data"
import type { Student, StudentStatus } from "../types"

const FILTERS: (StudentStatus | "ALL")[] = ["ALL", "ACTIVE", "WITHDRAWING", "BLOCK", "LONG_BLOCK", "RESERVED", "WITHDRAW", "COMPLETED", "NOT_ENROLLED"]
const STATUS_LABEL: Record<StudentStatus, string> = {
  ACTIVE: "Active",
  WITHDRAWING: "Withdraw (last package)",
  BLOCK: "Block",
  LONG_BLOCK: "Long-Block",
  RESERVED: "Reserved",
  WITHDRAW: "Withdraw",
  COMPLETED: "Completed",
  NOT_ENROLLED: "Not enrolled",
}
const STATUS_TONE: Record<StudentStatus, string> = {
  ACTIVE: "green",
  WITHDRAWING: "coral",
  BLOCK: "amber",
  LONG_BLOCK: "coral",
  RESERVED: "blue",
  WITHDRAW: "red",
  COMPLETED: "violet",
  NOT_ENROLLED: "slate",
}
const dash = "—"

function display(value?: string | number | null) {
  return value === undefined || value === null || value === "" ? dash : String(value)
}

function dateLabel(value?: string | null) {
  if (!value) return dash
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(date)
}

function ageLabel(value?: string | null) {
  if (!value) return dash
  const dob = new Date(value)
  if (Number.isNaN(dob.getTime())) return dash
  const now = new Date()
  let years = now.getFullYear() - dob.getFullYear()
  if (now.getMonth() < dob.getMonth() || (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate())) years -= 1
  return years >= 0 ? `${years} yrs` : dash
}

function StudentColumnsToggle({ all, onChange }: { all: boolean; onChange: (value: boolean) => void }) {
  const buttonClass = (active: boolean) => `inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${active ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`
  return <div role="group" aria-label="Columns" className="inline-flex items-center gap-0.5 rounded-lg bg-muted p-0.5">
    <button type="button" className={buttonClass(!all)} aria-pressed={!all} onClick={() => onChange(false)}><Rows3 className="size-3.5" />Simple</button>
    <button type="button" className={buttonClass(all)} aria-pressed={all} onClick={() => onChange(true)}><Columns3 className="size-3.5" />All columns</button>
  </div>
}

export default function StudentsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get("q")?.trim() ?? ""
  const status = searchParams.get("status") ?? ""
  const classId = searchParams.get("class") ?? ""
  const [searchText, setSearchText] = useState(q)
  const [allColumns, setAllColumns] = useState(false)

  useEffect(() => setSearchText(q), [q])
  useEffect(() => {
    try {
      setAllColumns(window.localStorage.getItem("columns:students") === "all")
    } catch {
      setAllColumns(false)
    }
  }, [])

  const setParam = useCallback((key: "q" | "status" | "class", value?: string) => {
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
      const next = searchText.trim() || undefined
      if (next !== (q || undefined)) setParam("q", next)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [searchText, q, setParam])

  const scopedStudents = useMemo(() => MOCK_STUDENTS.filter((student) => {
    const enrollmentClass = student.enrollment?.class ?? student.class
    const classMatch = !classId || enrollmentClass?.id === classId
    const words = q.toLocaleLowerCase().split(/\s+/).filter(Boolean)
    const haystack = [student.name, student.nickName, student.registrationNo, student.membershipId, student.parent?.phone, student.parent?.phone ? fmtPhone(student.parent.phone) : null].filter(Boolean).join(" ").toLocaleLowerCase()
    const digits = haystack.replace(/\D/g, "")
    const searchMatch = words.every((word) => haystack.includes(word) || (/^\d+$/.test(word) && digits.includes(word)))
    return classMatch && searchMatch
  }), [classId, q])
  const selectedStatus = FILTERS.includes(status as StudentStatus) ? status : "ALL"
  const students = useMemo(() => scopedStudents.filter((student) => selectedStatus === "ALL" || student.status === selectedStatus), [scopedStudents, selectedStatus])
  const counts = useMemo(() => Object.fromEntries(FILTERS.map((filter) => [filter, filter === "ALL" ? scopedStudents.length : scopedStudents.filter((student) => student.status === filter).length])), [scopedStudents])
  const classOptions = useMemo(() => {
    const options = new Map<string, string>()
    MOCK_STUDENTS.forEach((student) => {
      const item = student.enrollment?.class ?? student.class
      if (item?.id) options.set(item.id, item.name ?? item.code ?? item.id)
    })
    return [...options].map(([id, label]) => ({ id, label }))
  }, [])
  const page = Math.max(1, Number(searchParams.get("page") || 1))
  const limit = Math.max(1, Number(searchParams.get("limit") || 20))
  const totalPages = Math.ceil(students.length / limit)
  const pageRows = students.slice((page - 1) * limit, page * limit)
  const meta = { total: students.length, page: Math.min(page, Math.max(1, totalPages)), limit, totalPages }
  const showContact = students.some((student) => !!student.parent?.phone)

  const changeColumns = (value: boolean) => {
    setAllColumns(value)
    try {
      window.localStorage.setItem("columns:students", value ? "all" : "simple")
    } catch {
      // Keep the selection for the current page if browser storage is unavailable.
    }
  }

  return <>
    <AppHeader title="Students" subtitle="Every child in your branches." />
    <PageBody className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={searchText} onChange={(event) => setSearchText(event.target.value)} placeholder="Search name, Student ID or phone" className="h-9 bg-card pr-8 pl-8" aria-label="Search name, Student ID or phone" />
          {searchText && <button type="button" onClick={() => { setSearchText(""); setParam("q", undefined) }} className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground" aria-label="Clear search"><X className="size-3.5" /></button>}
        </div>
        <Select value={selectedStatus} onValueChange={(value) => setParam("status", value === "ALL" ? undefined : value)}>
          <SelectTrigger size="sm" aria-label="Status" className={`h-9 min-w-[8.5rem] gap-1.5 bg-card text-sm ${selectedStatus !== "ALL" ? "border-primary bg-accent font-medium" : ""}`}>
            <span className="text-muted-foreground">Status:</span><SelectValue>{selectedStatus === "ALL" ? `All · ${counts.ALL ?? 0}` : STATUS_LABEL[selectedStatus as StudentStatus]}</SelectValue>
          </SelectTrigger>
          <SelectContent><SelectItem value="ALL">All · {counts.ALL ?? 0}</SelectItem>{FILTERS.filter((filter) => filter !== "ALL" && (counts[filter] ?? 0) > 0).map((filter) => { const key = filter as StudentStatus; return <SelectItem key={key} value={key}><span>{STATUS_LABEL[key]}</span><span className="ml-auto pl-3 text-xs text-muted-foreground">{counts[key]}</span></SelectItem> })}</SelectContent>
        </Select>
        <Select value={classId || "ALL"} onValueChange={(value) => setParam("class", value === "ALL" ? undefined : value)}>
          <SelectTrigger size="sm" aria-label="Class" className={`h-9 min-w-[8.5rem] gap-1.5 bg-card text-sm ${classId ? "border-primary bg-accent font-medium" : ""}`}>
            <span className="text-muted-foreground">Class:</span><SelectValue>{classOptions.find((option) => option.id === classId)?.label ?? "All classes"}</SelectValue>
          </SelectTrigger>
          <SelectContent><SelectItem value="ALL">All classes</SelectItem>{classOptions.map((option) => <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <SectionCard title="Student register" hint={`${students.length} student${students.length === 1 ? "" : "s"}`} action={<StudentColumnsToggle all={allColumns} onChange={changeColumns} />} flush>
        {students.length === 0 ? <div className="p-4"><div className="rounded-lg bg-muted/40 px-4 py-4 text-center text-sm font-medium text-muted-foreground">No students in scope</div></div> : <div className="overflow-x-auto">
          <Table>
            <TableHeader><TableRow>{allColumns ? <>
              <TableHead>Student ID</TableHead><TableHead>Student</TableHead><TableHead>Gender</TableHead><TableHead>DOB / Age</TableHead><TableHead>Father / Mother</TableHead>{showContact && <TableHead>Contact</TableHead>}<TableHead>Town</TableHead><TableHead>Enrollment date</TableHead><TableHead>Class</TableHead><TableHead>Package</TableHead><TableHead>Classes used</TableHead><TableHead>D.A results</TableHead><TableHead>Referral from</TableHead><TableHead>Status</TableHead>
            </> : <><TableHead>Student</TableHead><TableHead>Parent</TableHead><TableHead>Class</TableHead><TableHead>Classes used</TableHead><TableHead>Status</TableHead></>}</TableRow></TableHeader>
            <TableBody>{pageRows.map((student) => {
              const enrollment = student.enrollment
              const classInfo = enrollment?.class ?? student.class
              const statusCode = (student.status ?? "NOT_ENROLLED") as StudentStatus
              const statusBadge = <StatusBadge text={STATUS_LABEL[statusCode]} style={STATUS_TONE[statusCode]} />
              const classCell = classInfo ? <>{classInfo.name ?? classInfo.code ?? dash}{classInfo.level && <div className="text-xs text-muted-foreground">Level {classInfo.level}</div>}</> : <span className="text-muted-foreground">{student.waitingRemark ?? dash}</span>
              const used = enrollment?.package?.sessions ? <div className="flex items-center gap-2"><div className="h-1.5 w-14 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(enrollment.held ?? 0, enrollment.package.sessions) / enrollment.package.sessions * 100}%` }} /></div>{enrollment.held ?? 0}/{enrollment.package.sessions}</div> : display(student.classesUsed)
              if (!allColumns) return <TableRow key={student.id}>
                <TableCell><div className="font-semibold">{student.name}{student.nickName ? ` (${student.nickName})` : ""}</div><div className="text-xs text-muted-foreground">{[student.registrationNo, student.branch?.short, ageLabel(student.dob)].filter(Boolean).join(" · ")}</div></TableCell>
                <TableCell>{student.parent?.fatherName ?? student.parent?.motherName ?? student.parent?.name ?? dash}{student.parent?.phone && <div className="text-xs text-muted-foreground">{fmtPhone(student.parent.phone)}</div>}</TableCell>
                <TableCell>{classCell}</TableCell><TableCell>{used}</TableCell><TableCell>{statusBadge}</TableCell>
              </TableRow>
              return <TableRow key={student.id}>
                <TableCell className="text-muted-foreground">{display(student.registrationNo)}{student.membershipId && <div className="text-[11px]">{student.membershipId}</div>}</TableCell>
                <TableCell className="font-semibold">{student.name}{student.nickName ? ` (${student.nickName})` : ""}<div className="text-xs font-normal text-muted-foreground">{display(student.branch?.short ?? student.branch?.name)}</div></TableCell>
                <TableCell>{display(student.gender)}</TableCell><TableCell>{dateLabel(student.dob)}<div className="text-xs text-muted-foreground">{ageLabel(student.dob)}</div></TableCell>
                <TableCell>{display(student.parent?.fatherName)}<div className="text-xs text-muted-foreground">{display(student.parent?.motherName ?? student.parent?.name)}</div></TableCell>
                {showContact && <TableCell className="text-muted-foreground">{display(fmtPhone(student.parent?.phone) || null)}</TableCell>}
                <TableCell className="text-muted-foreground">{display(student.parent?.town)}</TableCell><TableCell className="text-muted-foreground">{dateLabel(student.joinedAt)}</TableCell>
                <TableCell>{classCell}</TableCell><TableCell className="text-muted-foreground">{display(enrollment?.package?.name ?? student.package?.name)}</TableCell><TableCell>{used}</TableCell>
                <TableCell>{student.daResults?.length ? <span className="text-xs text-muted-foreground">{student.daResults.slice(0, 3).join(" · ")}</span> : <StatusBadge text="Pending" style="amber" />}</TableCell>
                <TableCell className="text-muted-foreground">{display(student.referralFrom)}</TableCell><TableCell>{statusBadge}</TableCell>
              </TableRow>
            })}</TableBody>
          </Table>
        </div>}
        {students.length > 10 && <DataPagination meta={meta} />}
      </SectionCard>
    </PageBody>
  </>
}
