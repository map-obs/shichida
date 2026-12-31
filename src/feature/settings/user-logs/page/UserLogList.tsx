"use client"

import { useMemo } from "react"
import { useSearchParams } from "@/lib/use-search-params"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { EmptyState, SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { FilterBar, FilterSelect, SearchInput } from "@/components/FilterBar"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { fmtDateTime } from "@/lib/format"
import { STAFF_ROLE_LABEL } from "@/lib/status"
import { MOCK_USER_LOG_COUNTS, MOCK_USER_LOG_ROWS } from "../mock-data"
import type { UserActivityAction } from "../types"

const ACTION: Record<UserActivityAction, { label: string; style: string }> = {
  LOGIN: { label: "Signed in", style: "b-green" },
  LOGOUT: { label: "Signed out", style: "b-slate" },
  LOGIN_FAILED: { label: "Failed sign-in", style: "b-red" },
}

const PAGE_SIZE = 50

/** Reporting → User log: sign-in, sign-out and failed sign-in history. */
export default function UserLogList() {
  const [sp, setSp] = useSearchParams()
  const action = sp.get("action") ?? undefined
  const q = sp.get("q") ?? undefined
  const pageParam = sp.get("page")

  const setParam = (key: string, value: string | undefined) =>
    setSp(
      (prev) => {
        const p = new URLSearchParams(prev)
        if (value) p.set(key, value)
        else p.delete(key)
        if (key !== "page") p.delete("page")
        return p
      },
      { replace: true }
    )

  const { rows, total, page, pageSize } = useMemo(() => {
    const filtered = MOCK_USER_LOG_ROWS.filter((r) => {
      if (action && r.action !== action) return false
      if (!q) return true
      const hay = `${r.userName ?? ""} ${r.email}`.toLowerCase()
      return q
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean)
        .every((w) => hay.includes(w))
    })
    const page = Math.max(0, Number(pageParam ?? "0") || 0)
    return {
      rows: filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
      total: filtered.length,
      page,
      pageSize: PAGE_SIZE,
    }
  }, [action, q, pageParam])

  const counts = MOCK_USER_LOG_COUNTS

  return (
    <>
      <AppHeader
        title="User log"
        subtitle="Who signed in and out, when, and from which device — including failed sign-in attempts."
      />
      <PageBody>
        <div className="space-y-4">
          <FilterBar
            end={
              <span className="text-sm text-muted-foreground">
                {total} entries
              </span>
            }
          >
            <SearchInput
              value={q}
              onChange={(v) => setParam("q", v)}
              placeholder="Search name or email…"
            />
            <FilterSelect
              label="Activity"
              value={action}
              onChange={(v) => setParam("action", v)}
              allLabel="All activity"
              options={(Object.keys(ACTION) as UserActivityAction[]).map(
                (a) => ({
                  value: a,
                  label: ACTION[a].label,
                  hint: counts[a],
                })
              )}
            />
          </FilterBar>
          <SectionCard title="Sign-in activity" flush>
            {rows.length ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>When</TableHead>
                      <TableHead>Staff member</TableHead>
                      <TableHead>Activity</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>IP address</TableHead>
                      <TableHead>Note</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((r) => (
                      <TableRow key={r.id} data-row-id={r.id}>
                        <TableCell className="whitespace-nowrap text-muted-foreground">
                          {fmtDateTime(r.at)}
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">
                            {r.userName ?? r.email}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {r.userName
                              ? r.email
                              : "No account with this email"}
                            {r.role &&
                              ` · ${STAFF_ROLE_LABEL[r.role] ?? r.role}`}
                          </div>
                        </TableCell>
                        <TableCell>
                          <StatusBadge
                            text={ACTION[r.action].label}
                            style={ACTION[r.action].style}
                          />
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {r.device ?? "—"}
                        </TableCell>
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {r.ip ?? "—"}
                        </TableCell>
                        <TableCell className="max-w-xs whitespace-normal text-muted-foreground">
                          {r.reason ?? ""}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="p-4">
                <EmptyState title="No sign-in activity recorded yet" />
              </div>
            )}
          </SectionCard>
          {total > pageSize && (
            <div className="flex gap-2">
              {page > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setParam("page", String(page - 1))}
                >
                  Newer
                </Button>
              )}
              {(page + 1) * pageSize < total && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setParam("page", String(page + 1))}
                >
                  Older
                </Button>
              )}
            </div>
          )}
        </div>
      </PageBody>
    </>
  )
}
