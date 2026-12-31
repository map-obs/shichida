"use client"

import { useState } from "react"
import { ChevronRight, Pencil, Users } from "lucide-react"
import { toast } from "sonner"
import { AppHeader } from "@/layout/AppHeader"
import { PageBody } from "@/components/PageBody"
import { SectionCard } from "@/components/SectionCard"
import { StatusBadge } from "@/components/StatusBadge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { MOCK_ACCESS_PAGE } from "../access-mock-data"
import { JobTitleMappingButton } from "../components/JobTitleMappingModal"
import { RoleDeleteButton, RoleFormButton } from "../components/RoleFormModal"
import { RoleEditor } from "../components/RoleEditor"
import { JOB_TITLE_LABEL } from "../labels"
import {
  PERMISSION_SECTIONS,
  ROLE_DESCRIPTION,
  SCOPE_OPTIONS,
  flagsOfLetters,
  levelIcon,
  levelOf,
} from "../permission-catalog"
import type {
  AccessPageData,
  CreateRoleInput,
  PermissionSetView,
  SaveRoleInput,
  UpdateJobTitleMappingInput,
  UpdateRoleInput,
} from "../types"

const scopeText = (v: string | undefined) =>
  SCOPE_OPTIONS.find((o) => o.value === v)?.label ?? "Set per job title"

export function PermissionsPage() {
  const [data, setData] = useState<AccessPageData>(MOCK_ACCESS_PAGE)
  const [view, setView] = useState<"roles" | "compare">("roles")

  const saveRole = (input: SaveRoleInput) => {
    const byModule = new Map(input.permissions.map((p) => [p.module, p]))
    setData((d) => ({
      ...d,
      permissions: d.permissions.map((p) => {
        if (p.permissionSet !== input.key) return p
        const next = byModule.get(p.module)
        return next ? { ...p, ...next } : p
      }),
      roleScopes: input.dataScope
        ? { ...d.roleScopes, [input.key]: input.dataScope }
        : d.roleScopes,
    }))
    toast.success("Role saved", { description: input.label })
  }

  const resetRole = ({ key, label }: { key: string; label: string }) => {
    const letters = MOCK_ACCESS_PAGE.defaults[key] ?? {}
    setData((d) => ({
      ...d,
      permissions: d.permissions.map((p) => {
        if (p.permissionSet !== key) return p
        const f = flagsOfLetters(letters[p.module])
        return { ...p, ...f }
      }),
      roleScopes: Object.fromEntries(
        Object.entries(d.roleScopes ?? {}).filter(([k]) => k !== key)
      ),
    }))
    toast.success("Role reset to default", { description: label })
  }

  const createRole = (input: CreateRoleInput) => {
    const base = input.label
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
    let key = `ROLE_${base || "CUSTOM"}`
    let n = 2
    setData((d) => {
      while (d.permissionSetDefs.some((r) => r.key === key)) {
        key = `ROLE_${base || "CUSTOM"}_${n++}`
      }
      const copyFrom = input.copyFrom
        ? d.permissions.filter((p) => p.permissionSet === input.copyFrom)
        : []
      const permissions = d.modules.map((module) => {
        const src = copyFrom.find((p) => p.module === module)
        return {
          id: `${key}:${module}`,
          permissionSet: key,
          module,
          view: src?.view ?? false,
          create: src?.create ?? false,
          edit: src?.edit ?? false,
          approve: src?.approve ?? false,
        }
      })
      return {
        ...d,
        permissionSetDefs: [
          ...d.permissionSetDefs,
          {
            key,
            label: input.label,
            description: input.description || null,
            builtIn: false,
            jobTitles: [],
            staffCount: 0,
            activeStaff: 0,
            branches: [],
          },
        ],
        permissionSets: [...d.permissionSets, key],
        permissions: [...d.permissions, ...permissions],
        defaults: { ...d.defaults, [key]: {} },
        defaultScopes: { ...d.defaultScopes, [key]: "OWN_BRANCH" },
      }
    })
    toast.success("Role created", { description: input.label })
  }

  const updateRole = (input: UpdateRoleInput) => {
    setData((d) => ({
      ...d,
      permissionSetDefs: d.permissionSetDefs.map((r) =>
        r.key === input.key
          ? { ...r, label: input.label, description: input.description || null }
          : r
      ),
    }))
    toast.success("Role updated", { description: input.label })
  }

  const deleteRole = ({ key, label }: { key: string; label: string }) => {
    setData((d) => ({
      ...d,
      permissionSetDefs: d.permissionSetDefs.filter((r) => r.key !== key),
      permissionSets: d.permissionSets.filter((k) => k !== key),
      permissions: d.permissions.filter((p) => p.permissionSet !== key),
      defaults: Object.fromEntries(
        Object.entries(d.defaults).filter(([k]) => k !== key)
      ),
      defaultScopes: Object.fromEntries(
        Object.entries(d.defaultScopes).filter(([k]) => k !== key)
      ),
    }))
    toast.success("Role deleted", { description: label })
  }

  const updateMapping = (input: UpdateJobTitleMappingInput) => {
    setData((d) => ({
      ...d,
      mappings: d.mappings.map((m) =>
        m.jobTitle === input.jobTitle
          ? { ...m, permissionSet: input.permissionSet, dataScope: input.dataScope }
          : m
      ),
    }))
    toast.success("Job title updated", {
      description: data.jobTitleLabels[input.jobTitle] ?? input.jobTitle,
    })
  }

  return (
    <>
      <AppHeader
        title="Roles"
        subtitle="Who can do what. Each staff member gets a role through their job title."
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={() => setView(view === "roles" ? "compare" : "roles")}
          >
            {view === "roles" ? "Compare roles" : "Back to roles"}
          </Button>
        }
      />
      <PageBody>
        {view === "roles" ? (
          <RolesList
            data={data}
            onCreateRole={createRole}
            onUpdateRole={updateRole}
            onDeleteRole={deleteRole}
            onSaveRole={saveRole}
            onResetRole={resetRole}
            onUpdateMapping={updateMapping}
          />
        ) : (
          <Compare data={data} />
        )}
      </PageBody>
    </>
  )
}

function scopeOf(data: AccessPageData, role: PermissionSetView): string | undefined {
  const override = data.roleScopes?.[role.key]
  if (override) return override
  const scopes = [
    ...new Set(
      data.mappings
        .filter((m) => m.permissionSet === role.key)
        .map((m) => m.dataScope)
    ),
  ]
  return scopes.length === 1 ? scopes[0] : undefined
}

function RolesList({
  data,
  onCreateRole,
  onUpdateRole,
  onDeleteRole,
  onSaveRole,
  onResetRole,
  onUpdateMapping,
}: {
  data: AccessPageData
  onCreateRole: (input: CreateRoleInput) => void
  onUpdateRole: (input: UpdateRoleInput) => void
  onDeleteRole: (input: { key: string; label: string }) => void
  onSaveRole: (input: SaveRoleInput) => void
  onResetRole: (input: { key: string; label: string }) => void
  onUpdateMapping: (input: UpdateJobTitleMappingInput) => void
}) {
  const [editing, setEditing] = useState<PermissionSetView | null>(null)
  const titleLabel = (t: string) =>
    data.jobTitleLabels[t] ?? JOB_TITLE_LABEL[t] ?? t
  return (
    <>
      <SectionCard
        title="Roles"
        hint="Open a role to choose what it can do in each area."
        action={
          <RoleFormButton
            roles={data.permissionSetDefs}
            onCreate={onCreateRole}
            onUpdate={onUpdateRole}
          />
        }
        flush
      >
        <ul className="divide-y">
          {data.permissionSetDefs.map((r) => {
            const [en, my] = ROLE_DESCRIPTION[r.key] ?? [r.description, null]
            return (
              <li
                key={r.key}
                className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{r.label}</span>
                    {!r.builtIn && (
                      <StatusBadge text="Custom" style="b-violet" />
                    )}
                  </div>
                  {en && <p className="text-sm text-muted-foreground">{en}</p>}
                  {my && <p className="text-xs text-muted-foreground">{my}</p>}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs text-muted-foreground">
                    <span>
                      Job titles:{" "}
                      <span className="text-foreground">
                        {r.jobTitles.map(titleLabel).join(", ") || "—"}
                      </span>
                    </span>
                    <span>
                      Sees:{" "}
                      <span className="text-foreground">
                        {scopeText(scopeOf(data, r))}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="size-3.5" />
                      <span className="text-foreground">
                        {r.activeStaff}
                      </span>{" "}
                      staff
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button size="sm" onClick={() => setEditing(r)}>
                    <Pencil className="size-4" />
                    Edit
                  </Button>
                  {!r.builtIn && (
                    <>
                      <RoleFormButton
                        existing={r}
                        roles={data.permissionSetDefs}
                        onCreate={onCreateRole}
                        onUpdate={onUpdateRole}
                      />
                      <RoleDeleteButton role={r} onDelete={onDeleteRole} />
                    </>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </SectionCard>

      <details className="group rounded-lg border bg-card">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 px-4 py-3 text-sm font-semibold">
          <ChevronRight className="size-4 transition-transform group-open:rotate-90" />
          Change which role a job title uses
          <span className="font-normal text-muted-foreground">
            — rarely needed
          </span>
        </summary>
        <div className="overflow-x-auto border-t">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Job title</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Sees</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.mappings.map((m) => (
                <TableRow key={m.jobTitle} data-row-id={m.jobTitle}>
                  <TableCell className="font-medium">
                    {titleLabel(m.jobTitle)}
                  </TableCell>
                  <TableCell>
                    {data.permissionSetDefs.find(
                      (d) => d.key === m.permissionSet
                    )?.label ?? "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {scopeText(m.dataScope)}
                  </TableCell>
                  <TableCell className="text-right">
                    <JobTitleMappingButton
                      jobTitle={m.jobTitle}
                      jobTitleLabel={titleLabel(m.jobTitle)}
                      permissionSet={m.permissionSet}
                      dataScope={m.dataScope}
                      roles={data.permissionSetDefs}
                      onSave={onUpdateMapping}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </details>

      {editing && (
        <RoleEditor
          key={editing.key}
          role={editing}
          permissions={data.permissions.filter(
            (p) => p.permissionSet === editing.key
          )}
          scope={scopeOf(data, editing)}
          defaults={editing.builtIn ? data.defaults[editing.key] : undefined}
          defaultScope={data.defaultScopes[editing.key]}
          open
          onOpenChange={(o) => !o && setEditing(null)}
          onSave={(input) => {
            onSaveRole(input)
            setEditing(null)
          }}
          onReset={(input) => {
            onResetRole(input)
            setEditing(null)
          }}
        />
      )}
    </>
  )
}

/** Read-only: every role side by side, in plain names. */
function Compare({ data }: { data: AccessPageData }) {
  const roles = data.permissionSetDefs
  const flags = new Map(
    data.permissions.map((p) => [`${p.permissionSet}:${p.module}`, p])
  )
  return (
    <SectionCard
      title="Compare roles"
      hint="✓ view · ✎ edit (add and change) · ★ approve · blank = no access"
      flush
    >
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-56">Area</TableHead>
              {roles.map((r) => (
                <TableHead
                  key={r.key}
                  className="min-w-24 text-center text-xs whitespace-normal"
                >
                  {r.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {PERMISSION_SECTIONS.map((s) => [
              <TableRow key={s.title} className="bg-muted/40 hover:bg-muted/40">
                <TableCell
                  colSpan={roles.length + 1}
                  className="text-xs font-semibold tracking-wide uppercase"
                >
                  {s.title}
                </TableCell>
              </TableRow>,
              ...s.areas.map((a) => (
                <TableRow key={a.module} data-row-id={a.module}>
                  <TableCell className="whitespace-normal">{a.label}</TableCell>
                  {roles.map((r) => (
                    <TableCell key={r.key} className="text-center">
                      {levelIcon(
                        levelOf(flags.get(`${r.key}:${a.module}`)).level
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              )),
            ])}
          </TableBody>
        </Table>
      </div>
    </SectionCard>
  )
}
