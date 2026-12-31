"use client"

import { useMemo } from "react"
import Link from "next/link"
import { useSearchParams } from "@/lib/use-search-params"
import type { ColumnDef } from "@tanstack/react-table"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { EmptyState, SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { DataTable } from "@/components/DataTable"
import { Button } from "@/components/ui/button"
import { fmtDateTime } from "@/lib/format"
import {
  FilterBar,
  FilterSelect,
  SearchInput,
  matchesSearch,
} from "@/components/FilterBar"
import { MOCK_AUDIT_BRANCHES, MOCK_AUDIT_ENTITIES, MOCK_AUDIT_ROWS } from "../mock-data"
import type { AuditLogRow } from "../types"

const ACTION_STYLE: Record<string, string> = {
  CREATE: "b-green",
  EDIT: "b-blue",
  APPROVE: "b-green",
  REJECT: "b-red",
  DELETE: "b-red",
  IMPORT: "b-violet",
}

const PAGE_SIZE = 50

/** Before → after values, when the action recorded them. */
function Changes({ data }: { data: unknown }) {
  const changes =
    data && typeof data === "object" && "changes" in data
      ? (data as { changes: Record<string, [unknown, unknown]> }).changes
      : null
  if (!changes || !Object.keys(changes).length) return null
  const show = (v: unknown) =>
    v === null || v === undefined
      ? "—"
      : typeof v === "object"
        ? JSON.stringify(v)
        : String(v)
  return (
    <div className="mt-1 text-xs text-muted-foreground">
      {Object.entries(changes).map(([k, [a, b]]) => (
        <div key={k}>
          {k}: <s>{show(a)}</s> → <strong>{show(b)}</strong>
        </div>
      ))}
    </div>
  )
}

export default function AuditLogList() {
  const [sp, setSp] = useSearchParams()
  const entity = sp.get("entity") ?? undefined
  const search = sp.get("q") ?? undefined
  const action = sp.get("action") ?? undefined
  const user = sp.get("user") ?? undefined
  const pageParam = sp.get("page")

  const setParam = (key: string, value: string | undefined) =>
    setSp(
      (prev) => {
        const p = new URLSearchParams(prev)
        if (value) p.set(key, value)
        else p.delete(key)
        if (key === "entity" || key === "user") p.delete("page")
        return p
      },
      { replace: true }
    )

  const branchShort = useMemo(
    () => new Map(MOCK_AUDIT_BRANCHES.map((b) => [b.id, b.short])),
    []
  )

  // Server-side equivalent filters: entity + staff member narrow the dataset, then
  // page through it; search and action filter the loaded page like the client does.
  const { rows, total, page, pageSize, entities } = useMemo(() => {
    const filtered = MOCK_AUDIT_ROWS.filter(
      (r) => (!entity || r.entity === entity) && (!user || r.userId === user)
    )
    const page = Math.max(0, Number(pageParam ?? "0") || 0)
    const pageSize = PAGE_SIZE
    return {
      rows: filtered.slice(page * pageSize, (page + 1) * pageSize),
      total: filtered.length,
      page,
      pageSize,
      entities: MOCK_AUDIT_ENTITIES,
    }
  }, [entity, user, pageParam])

  const link = (p: Record<string, string | undefined>) => {
    const qs = new URLSearchParams(
      Object.entries({ entity, user, ...p }).filter(([, v]) => v) as [
        string,
        string,
      ][]
    )
    return `/settings/audit-logs${qs.size ? `?${qs}` : ""}`
  }

  const columns = useMemo<ColumnDef<AuditLogRow>[]>(
    () => [
      {
        id: "at",
        header: "When",
        cell: ({ row: { original: r } }) => (
          <span className="whitespace-nowrap text-muted-foreground">
            {fmtDateTime(r.at)}
          </span>
        ),
      },
      {
        id: "who",
        header: "Who",
        cell: ({ row: { original: r } }) =>
          r.user ? (
            <Link
              href={link({ user: r.userId ?? undefined, page: undefined })}
              className="text-primary hover:underline"
            >
              {r.user.name}
            </Link>
          ) : (
            <span className="text-muted-foreground">System</span>
          ),
      },
      {
        id: "action",
        header: "Action",
        cell: ({ row: { original: r } }) => (
          <StatusBadge
            text={r.action}
            style={ACTION_STYLE[r.action] ?? "b-slate"}
          />
        ),
      },
      {
        id: "record",
        header: "Record",
        cell: ({ row: { original: r } }) => (
          <span className="text-muted-foreground">
            {r.entity}
            {r.branchId ? ` · ${branchShort.get(r.branchId) ?? r.branchId}` : ""}
          </span>
        ),
      },
      {
        id: "summary",
        header: "What changed",
        cell: ({ row: { original: r } }) => (
          <div className="max-w-xl whitespace-normal">
            {r.summary}
            <Changes data={r.data} />
          </div>
        ),
      },
    ],
    [branchShort]
  )

  const shown = shownRows(rows, search, action)

  return (
    <>
      <AppHeader
        title="Audit log"
        subtitle="Every create, edit, approval and deletion made by staff — who, what and when."
      />
      <PageBody>
        <div className="space-y-4">
          <FilterBar>
            <SearchInput
              value={search}
              onChange={(v) => setParam("q", v)}
              placeholder="Search this page…"
            />
            <FilterSelect
              label="Record"
              value={entity}
              onChange={(v) => setParam("entity", v)}
              allLabel="Everything"
              options={entities.map((e) => ({
                value: e.entity,
                label: e.entity,
                hint: e.count,
              }))}
            />
            <FilterSelect
              label="Action"
              value={action}
              onChange={(v) => setParam("action", v)}
              allLabel="All actions"
              options={[...new Set(rows.map((r) => r.action))].map((a) => ({
                value: a,
                label: a,
              }))}
            />
            {user && (
              <FilterSelect
                label="Who"
                value={user}
                onChange={(v) => setParam("user", v)}
                allLabel="Everyone"
                options={[
                  {
                    value: user,
                    label:
                      rows.find((r) => r.userId === user)?.user?.name ??
                      "Selected staff",
                  },
                ]}
              />
            )}
          </FilterBar>
          <SectionCard title={`${total} entries`} flush>
            {shown.length ? (
              <div className="overflow-x-auto">
                <DataTable data={shown} columns={columns} />
              </div>
            ) : (
              <div className="p-4">
                <EmptyState title="Nothing recorded yet" />
              </div>
            )}
          </SectionCard>
          {total > pageSize && (
            <div className="flex gap-2">
              {page > 0 && (
                <Button asChild variant="outline" size="sm">
                  <Link href={link({ page: String(page - 1) })}>Newer</Link>
                </Button>
              )}
              {(page + 1) * pageSize < total && (
                <Button asChild variant="outline" size="sm">
                  <Link href={link({ page: String(page + 1) })}>Older</Link>
                </Button>
              )}
            </div>
          )}
        </div>
      </PageBody>
    </>
  )
}

/** Search and action filter over the loaded page (the backend pages by record type and staff). */
function shownRows(
  rows: AuditLogRow[],
  q: string | undefined,
  action: string | undefined
) {
  return rows.filter(
    (r) =>
      (!action || r.action === action) &&
      matchesSearch(q, r.summary, r.entity, r.user?.name, r.action)
  )
}
