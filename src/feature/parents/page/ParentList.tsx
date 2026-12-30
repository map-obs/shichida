"use client"

import { useEffect, useMemo, useState } from "react"
import { Search, X } from "lucide-react"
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
import { MOCK_PARENTS } from "../mock-data"

const FILTERS = [
  { value: "club", label: "Royal Club members" },
  { value: "vip", label: "VIP" },
  { value: "noviber", label: "Phone only" },
  { value: "active", label: "Child in class" },
]
const TIER_LABEL: Record<string, string> = { NORMAL: "Normal", ORDINARY: "Ordinary", GOLD: "Gold", PLATINUM: "Platinum", DIAMOND: "Diamond", VIP: "VIP" }

function shortDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(date)
}

export default function ParentList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get("q")?.trim() ?? ""
  const filter = searchParams.get("f") ?? ""
  const [draft, setDraft] = useState(query)
  const page = Math.max(1, Number(searchParams.get("page") || 1))
  const limit = Math.max(1, Number(searchParams.get("limit") || 20))

  useEffect(() => setDraft(query), [query])
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = draft.trim() || undefined
      if (next !== (query || undefined)) updateParam("q", next)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [draft, query])

  const updateParam = (key: "q" | "f", value?: string) => setSearchParams((previous) => {
    const next = new URLSearchParams(previous)
    if (value) next.set(key, value)
    else next.delete(key)
    next.delete("page")
    return next
  }, { replace: true })

  const parents = useMemo(() => MOCK_PARENTS.filter((parent) => {
    const matchesFilter = !filter || (filter === "club" ? !!parent.royalTier : filter === "vip" ? parent.vip : filter === "noviber" ? !parent.viber : filter === "active" ? parent.childActive : true)
    const haystack = [parent.name, parent.phone, fmtPhone(parent.phone), parent.branchName, ...parent.children].join(" ").toLocaleLowerCase()
    const matchesQuery = query.toLocaleLowerCase().split(/\s+/).filter(Boolean).every((word) => haystack.includes(word))
    return matchesFilter && matchesQuery
  }), [filter, query])
  const totalPages = Math.ceil(parents.length / limit)
  const safePage = Math.min(page, Math.max(totalPages, 1))
  const pageRows = parents.slice((safePage - 1) * limit, safePage * limit)
  const meta = { total: parents.length, page: safePage, limit, totalPages }
  const activeLabel = FILTERS.find((item) => item.value === filter)?.label

  return <>
    <AppHeader title="Parents" subtitle="The contact record behind every child, including Viber reachability and loyalty tier." />
    <PageBody>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Search parent, child or phone" className="h-9 bg-card pr-8 pl-8" aria-label="Search parent, child or phone" />
          {draft && <button type="button" onClick={() => { setDraft(""); updateParam("q") }} className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-muted-foreground hover:text-foreground" aria-label="Clear search"><X className="size-3.5" /></button>}
        </div>
        <Select value={filter || "ALL"} onValueChange={(value) => updateParam("f", value === "ALL" ? undefined : value)}>
          <SelectTrigger size="sm" aria-label="Show parents" className={`h-9 min-w-[8.5rem] gap-1.5 bg-card text-sm ${filter ? "border-primary bg-accent font-medium" : ""}`}>
            <span className="text-muted-foreground">Show:</span><SelectValue>{activeLabel ?? "All"}</SelectValue>
          </SelectTrigger>
          <SelectContent><SelectItem value="ALL">All</SelectItem>{FILTERS.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <SectionCard title="Parent directory" hint={`${parents.length} famil${parents.length === 1 ? "y" : "ies"} · the Student Database import adds parents with their children`} flush>
        {parents.length === 0 ? <div className="p-4"><div className="rounded-lg bg-muted/40 px-4 py-4 text-center text-sm font-medium text-muted-foreground">No parents in scope</div></div> : <div className="overflow-x-auto"><Table>
          <TableHeader><TableRow><TableHead>Parent</TableHead><TableHead>Phone</TableHead><TableHead>Children</TableHead><TableHead>Branch</TableHead><TableHead>Viber</TableHead><TableHead>Royal Club</TableHead><TableHead>Joined</TableHead></TableRow></TableHeader>
          <TableBody>{pageRows.map((parent) => <TableRow key={parent.id}>
            <TableCell className="font-semibold">{parent.name}</TableCell>
            <TableCell>{fmtPhone(parent.phone)}</TableCell><TableCell>{parent.children.join(", ") || "—"}</TableCell><TableCell className="text-muted-foreground">{parent.branchName}</TableCell>
            <TableCell><StatusBadge text={parent.viber ? "Yes" : "No"} /></TableCell>
            <TableCell><StatusBadge text={parent.royalTier ? TIER_LABEL[parent.royalTier] ?? parent.royalTier : "Ordinary"} /></TableCell><TableCell className="text-muted-foreground">{shortDate(parent.joinedAt)}</TableCell>
          </TableRow>)}</TableBody>
        </Table></div>}
        {parents.length > 10 && <DataPagination meta={meta} />}
      </SectionCard>
    </PageBody>
  </>
}
