"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "@/lib/use-search-params"
import type { ColumnDef } from "@tanstack/react-table"
import { toast } from "sonner"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { DataTable } from "@/components/DataTable"
import { STAFF_ROLE_LABEL } from "@/lib/status"
import { DATA_SCOPE_LABEL } from "@/feature/admin/labels"
import { instructorColour } from "@/lib/branch-schedule"
import { useProfile } from "@/feature/profile/hooks/useProfile"
import { UserFormButton, UserStatusButtons } from "../components/UserFormModal"
import {
  FilterBar,
  FilterSelect,
  SearchInput,
  matchesSearch,
} from "@/components/FilterBar"
import { MOCK_STAFF } from "../mock-data"
import type { StaffAccount, StaffAccountsData, UserInput } from "../types"

const SHOW_OPTIONS: [string, string][] = [
  ["", "Active"],
  ["inactive", "Deactivated"],
  ["all", "All"],
]

export function StaffAccountsPage() {
  const [sp, setSp] = useSearchParams()
  const branch = sp.get("branch") ?? undefined
  const show = sp.get("show") ?? undefined
  const search = sp.get("q") ?? undefined
  const role = sp.get("role") ?? undefined

  const [data, setData] = useState<StaffAccountsData>(() => ({
    ...MOCK_STAFF,
    users: MOCK_STAFF.users.map((u) => ({
      ...u,
      extraBranchIds: u.extraBranchIds ? [...u.extraBranchIds] : undefined,
    })),
  }))
  const { users, branches, permissionSets } = data
  const { data: me } = useProfile()

  const branchShort = useMemo(
    () => new Map(branches.map((b) => [b.id, b.short])),
    [branches]
  )
  const roleOpts = permissionSets
  const roleLabel = useMemo(
    () => new Map(roleOpts.map((r) => [r.key, r.label])),
    [roleOpts]
  )

  const branchOpts = useMemo(
    () => branches.map((b) => ({ id: b.id, label: b.name })),
    [branches]
  )

  const hiOpts = useMemo(
    () =>
      users
        .filter((u) => u.role === "HI" && u.active)
        .map((u) => ({ id: u.id, name: u.name })),
    [users]
  )

  const setParam = (key: string, value: string | undefined) =>
    setSp(
      (prev) => {
        const p = new URLSearchParams(prev)
        if (value) p.set(key, value)
        else p.delete(key)
        return p
      },
      { replace: true }
    )

  const saveUser = (payload: {
    id?: string
    password?: string
    input: UserInput
  }) => {
    const { id, input } = payload
    setData((prev) => {
      const branch = branches.find((b) => b.id === input.branchId) ?? null
      if (id) {
        return {
          ...prev,
          users: prev.users.map((u) =>
            u.id === id
              ? {
                  ...u,
                  ...input,
                  nameMm: input.nameMm || null,
                  title: input.title || null,
                  nickname: input.nickname || null,
                  shortCode: input.shortCode || null,
                  timetableColor: input.timetableColor || null,
                  branch,
                }
              : u
          ),
        }
      }
      const user: StaffAccount = {
        id: `staff-${Date.now()}`,
        email: input.email,
        name: input.name,
        nameMm: input.nameMm || null,
        shortCode: input.shortCode || null,
        nickname: input.nickname || null,
        timetableColor: input.timetableColor || null,
        active: true,
        deactivatedAt: null,
        role: input.role,
        title: input.title || null,
        avatarKey: "",
        branchId: input.branchId,
        branch,
        createdAt: new Date().toISOString(),
        permissionSetKey: input.permissionSetKey ?? null,
        extraBranchIds: input.extraBranchIds,
        dataScopeOverride: input.dataScopeOverride ?? null,
        joinDate: input.joinDate ?? null,
        assignedHiId: input.assignedHiId ?? null,
        starLevel: input.starLevel ?? 0,
      }
      return { ...prev, users: [...prev.users, user] }
    })
    toast.success(id ? "Staff account updated" : "Staff account created")
  }

  const resetPassword = (p: { id: string; name: string; password: string }) => {
    toast.success(`Password reset for ${p.name}`)
  }

  const setActive = (p: { id: string; name: string; active: boolean }) => {
    setData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === p.id
          ? {
              ...u,
              active: p.active,
              deactivatedAt: p.active ? null : new Date().toISOString(),
            }
          : u
      ),
    }))
    toast.success(
      p.active ? `${p.name} reactivated` : `${p.name} deactivated`
    )
  }

  const filtered = useMemo(() => {
    const byBranch = branch
      ? users.filter((u) => u.branchId === branch)
      : users
    const byShow =
      show === "all"
        ? byBranch
        : show === "inactive"
          ? byBranch.filter((u) => !u.active)
          : byBranch.filter((u) => u.active)
    return byShow.filter(
      (u) =>
        (!role || u.role === role) &&
        matchesSearch(
          search,
          u.name,
          u.nameMm,
          u.email,
          u.title,
          u.shortCode,
          u.nickname
        )
    )
  }, [users, branch, show, role, search])

  const columns = useMemo<ColumnDef<StaffAccount>[]>(
    () => [
      {
        id: "name",
        header: "Name",
        cell: ({ row: { original: u } }) => (
          <>
            <span className="font-medium">{u.name}</span>
            {u.nameMm && (
              <div className="text-xs text-muted-foreground">{u.nameMm}</div>
            )}
          </>
        ),
      },
      {
        id: "role",
        header: "Job title",
        cell: ({ row: { original: u } }) => (
          <>
            {STAFF_ROLE_LABEL[u.role] ?? u.role}
            {u.title && (
              <div className="text-xs text-muted-foreground">{u.title}</div>
            )}
          </>
        ),
      },
      {
        id: "permissionRole",
        header: "Role",
        cell: ({ row: { original: u } }) => (
          <>
            {u.permissionSetKey ? (
              <StatusBadge
                text={roleLabel.get(u.permissionSetKey) ?? u.permissionSetKey}
                style="b-violet"
              />
            ) : (
              <span className="text-muted-foreground">Job title default</span>
            )}
            {u.dataScopeOverride && (
              <div className="mt-1">
                <StatusBadge
                  text={
                    DATA_SCOPE_LABEL[u.dataScopeOverride] ?? u.dataScopeOverride
                  }
                  style="b-blue"
                />
              </div>
            )}
          </>
        ),
      },
      {
        id: "branch",
        header: "Branch",
        cell: ({ row: { original: u } }) => (
          <>
            {u.branch?.short ?? "—"}
            {!!u.extraBranchIds?.length && (
              <div className="text-xs text-muted-foreground">
                +{" "}
                {u.extraBranchIds
                  .map((id) => branchShort.get(id) ?? id)
                  .join(", ")}
              </div>
            )}
          </>
        ),
      },
      {
        id: "nickname",
        header: "Nickname · colour",
        cell: ({ row: { original: u } }) =>
          u.role === "HI" || u.role === "INSTRUCTOR" ? (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block size-3 rounded-[3px]"
                style={{ background: instructorColour(u) }}
              />
              {u.nickname ?? (
                <span className="text-muted-foreground">not set</span>
              )}
            </span>
          ) : (
            <span className="text-muted-foreground">—</span>
          ),
      },
      {
        id: "email",
        header: "Login",
        cell: ({ row: { original: u } }) => (
          <span className="text-muted-foreground">{u.email}</span>
        ),
      },
      {
        id: "status",
        header: "Status",
        cell: ({ row: { original: u } }) =>
          u.active ? (
            <StatusBadge text="Active" style="b-green" />
          ) : (
            <StatusBadge text="Deactivated" style="b-slate" />
          ),
      },
      {
        id: "row-actions",
        header: "",
        cell: ({ row: { original: u } }) => (
          <div className="flex flex-nowrap items-center gap-1.5 whitespace-nowrap">
            <UserFormButton
              branches={branchOpts}
              roles={roleOpts}
              headInstructors={hiOpts}
              onSave={saveUser}
              existing={{
                id: u.id,
                active: u.active,
                name: u.name,
                nameMm: u.nameMm ?? "",
                email: u.email,
                role: u.role,
                title: u.title ?? "",
                branchId: u.branchId,
                nickname: u.nickname ?? "",
                shortCode: u.shortCode ?? "",
                timetableColor: u.timetableColor ?? "",
                extraBranchIds: u.extraBranchIds ?? [],
                dataScopeOverride: u.dataScopeOverride ?? null,
                permissionSetKey: u.permissionSetKey,
                joinDate: u.joinDate ?? null,
                assignedHiId: u.assignedHiId ?? null,
                starLevel: u.starLevel ?? 0,
              }}
            />
            <UserStatusButtons
              id={u.id}
              name={u.name}
              active={u.active}
              self={u.id === me?.id}
              onResetPassword={resetPassword}
              onSetActive={setActive}
            />
          </div>
        ),
      },
    ],
    [branchOpts, branchShort, roleOpts, roleLabel, me?.id, hiOpts]
  )

  return (
    <>
      <AppHeader
        title="Staff accounts"
        subtitle="Create, edit and deactivate staff logins. The job title decides the default role and data scope (Roles & permissions); a person can also be given their own role."
        actions={
          <UserFormButton
            branches={branchOpts}
            roles={roleOpts}
            headInstructors={hiOpts}
            onSave={saveUser}
          />
        }
      />
      <PageBody>
        <div className="space-y-4">
          <FilterBar>
            <SearchInput
              value={search}
              onChange={(v) => setParam("q", v)}
              placeholder="Search name, email, title…"
            />
            <FilterSelect
              label="Branch"
              value={branch}
              onChange={(v) => setParam("branch", v)}
              allLabel="All branches"
              options={branches.map((b) => ({
                value: b.id,
                label: b.short,
                hint: branch
                  ? undefined
                  : users.filter((u) => u.branchId === b.id).length,
              }))}
            />
            <FilterSelect
              label="Role"
              value={role}
              onChange={(v) => setParam("role", v)}
              allLabel="All roles"
              options={[...new Set(users.map((u) => u.role))].map((r) => ({
                value: r,
                label: STAFF_ROLE_LABEL[r] ?? r,
              }))}
            />
            <FilterSelect
              label="Status"
              value={show || "active"}
              includeAll={false}
              onChange={(v) =>
                setParam("show", v === "active" ? undefined : v)
              }
              options={SHOW_OPTIONS.map(([k, label]) => ({
                value: k || "active",
                label,
              }))}
            />
          </FilterBar>
          <SectionCard title={`${filtered.length} staff`} flush>
            <div className="overflow-x-auto">
              <DataTable
                data={filtered}
                columns={columns}
                emptyMessage="No staff found."
              />
            </div>
          </SectionCard>
        </div>
      </PageBody>
    </>
  )
}
