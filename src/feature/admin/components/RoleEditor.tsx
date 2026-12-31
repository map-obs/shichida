import { useMemo, useState } from "react"
import { ChevronRight, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import type { DataScope } from "@/feature/settings/staff-accounts/types"
import {
  AREA_BY_MODULE,
  LEVELS,
  PERMISSION_SECTIONS,
  ROLE_DESCRIPTION,
  SCOPE_OPTIONS,
  flagsOfLetters,
  levelFlags,
  levelLabel,
  levelOf,
  type AccessLevel,
} from "../permission-catalog"
import type {
  Permission,
  PermissionFlags,
  PermissionSetView,
  SaveRoleInput,
} from "../types"

interface Change {
  module: string
  label: string
  from: string
  to: string
}

const scopeLabel = (v: string | undefined) =>
  SCOPE_OPTIONS.find((o) => o.value === v)?.label ?? "—"

/** Edit one role: a dropdown per area (grouped like the sidebar) and its data scope. */
export function RoleEditor({
  role,
  permissions,
  scope,
  defaults,
  defaultScope,
  open,
  onOpenChange,
  onSave,
  onReset,
}: {
  role: PermissionSetView
  /** This role's stored rows. */
  permissions: Permission[]
  scope: string | undefined
  /** "vcea" letters per area as shipped — built-in roles only. */
  defaults: Record<string, string> | undefined
  defaultScope: string | undefined
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (input: SaveRoleInput) => void
  onReset: (input: { key: string; label: string }) => void
}) {
  const stored = useMemo(
    () => new Map(permissions.map((p) => [p.module, p as PermissionFlags])),
    [permissions]
  )
  const [picked, setPicked] = useState<Record<string, AccessLevel>>({})
  const [newScope, setNewScope] = useState<string | undefined>(scope)
  const [step, setStep] = useState<"edit" | "confirm" | "reset">("edit")
  const close = () => {
    onOpenChange(false)
    setPicked({})
    setStep("edit")
  }

  const shownLevel = (module: string) =>
    picked[module] ?? levelOf(stored.get(module)).level

  const changes: Change[] = Object.entries(picked)
    .filter(([module, level]) => {
      const cur = levelOf(stored.get(module))
      return cur.custom || cur.level !== level
    })
    .map(([module, level]) => {
      const cur = levelOf(stored.get(module))
      return {
        module,
        label: AREA_BY_MODULE.get(module)?.label ?? "Other",
        from: levelLabel(cur.level) + (cur.custom ? " (custom)" : ""),
        to: levelLabel(level),
      }
    })
    .filter((c) => c.from !== c.to)
  const scopeChanged = newScope !== undefined && newScope !== scope

  // What Reset to default would change.
  const resetChanges: Change[] = defaults
    ? PERMISSION_SECTIONS.flatMap((s) => s.areas).flatMap((a) => {
        const cur = levelOf(stored.get(a.module))
        const def = levelOf(flagsOfLetters(defaults[a.module]))
        const from = levelLabel(cur.level) + (cur.custom ? " (custom)" : "")
        const to = levelLabel(def.level) + (def.custom ? " (custom)" : "")
        const curF = stored.get(a.module)
        const defF = flagsOfLetters(defaults[a.module])
        const same =
          (curF?.view ?? false) === defF.view &&
          (curF?.create ?? false) === defF.create &&
          (curF?.edit ?? false) === defF.edit &&
          (curF?.approve ?? false) === defF.approve
        return same ? [] : [{ module: a.module, label: a.label, from, to }]
      })
    : []
  const resetScopeChange =
    defaultScope && defaultScope !== scope
      ? `Data scope: ${scopeLabel(scope)} → ${scopeLabel(defaultScope)}`
      : null

  const [en, my] = ROLE_DESCRIPTION[role.key] ?? [role.description ?? "", ""]

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(o) : close())}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {step === "edit"
              ? `Edit role: ${role.label}`
              : step === "confirm"
                ? "Check your changes"
                : `Reset "${role.label}" to default?`}
          </DialogTitle>
          <DialogDescription>
            {step === "edit" ? (
              <>
                {en}
                {my && <span className="mt-0.5 block text-xs">{my}</span>}
              </>
            ) : step === "confirm" ? (
              "These changes apply to everyone with this role from their next page load. They are written to the audit log."
            ) : (
              "This puts every area back to how the role was shipped. It is written to the audit log."
            )}
          </DialogDescription>
        </DialogHeader>

        {step === "edit" && (
          <div className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="role-scope">
                Which records they see{" "}
                <span className="font-normal text-muted-foreground">
                  · မြင်ရသော မှတ်တမ်းများ
                </span>
              </Label>
              <NativeSelect
                id="role-scope"
                className="w-full sm:w-72"
                value={newScope ?? ""}
                onChange={(e) => setNewScope(e.target.value)}
                disabled={!role.jobTitles.length}
              >
                {!newScope && (
                  <NativeSelectOption value="">—</NativeSelectOption>
                )}
                {SCOPE_OPTIONS.map((o) => (
                  <NativeSelectOption key={o.value} value={o.value}>
                    {o.label} · {o.labelMy}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              {!role.jobTitles.length && (
                <p className="text-xs text-muted-foreground">
                  Set by each staff member's job title until a job title uses
                  this role.
                </p>
              )}
            </div>

            {PERMISSION_SECTIONS.map((section) => {
              const rows = (
                <ul className="divide-y rounded-md border">
                  {section.areas.map((a) => {
                    const cur = levelOf(stored.get(a.module))
                    const level = shownLevel(a.module)
                    return (
                      <li
                        key={a.module}
                        className="flex flex-col gap-1.5 px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="min-w-0 text-sm">
                          <span className="block font-medium">{a.label}</span>
                          <span className="block text-xs text-muted-foreground">
                            {a.labelMy}
                            {cur.custom && !picked[a.module] && (
                              <> · a custom mix — kept unless you change it</>
                            )}
                          </span>
                        </span>
                        <NativeSelect
                          aria-label={`Access to ${a.label}`}
                          className="w-full sm:w-64"
                          value={level}
                          onChange={(e) =>
                            setPicked((p) => ({
                              ...p,
                              [a.module]: e.target.value as AccessLevel,
                            }))
                          }
                        >
                          {LEVELS.map((l) => (
                            <NativeSelectOption key={l.value} value={l.value}>
                              {l.label} · {l.labelMy}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                      </li>
                    )
                  })}
                </ul>
              )
              return section.adminOnly ? (
                <details key={section.title} className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold">
                    <ChevronRight className="size-4 transition-transform group-open:rotate-90" />
                    {section.title}
                    <span className="font-normal text-muted-foreground">
                      · {section.titleMy} — usually Admin only
                    </span>
                  </summary>
                  <div className="mt-2">{rows}</div>
                </details>
              ) : (
                <section key={section.title} className="space-y-2">
                  <h3 className="text-sm font-semibold">
                    {section.title}{" "}
                    <span className="font-normal text-muted-foreground">
                      · {section.titleMy}
                    </span>
                  </h3>
                  {rows}
                </section>
              )
            })}
          </div>
        )}

        {step === "confirm" && (
          <ChangeList
            changes={changes}
            extra={
              scopeChanged
                ? `Data scope: ${scopeLabel(scope)} → ${scopeLabel(newScope)}`
                : null
            }
          />
        )}

        {step === "reset" && (
          <ChangeList
            changes={resetChanges}
            extra={resetScopeChange}
            empty="This role is already at its default — nothing will change."
          />
        )}

        <DialogFooter className="gap-2 sm:justify-between">
          {step === "edit" ? (
            <>
              {defaults ? (
                <Button variant="ghost" onClick={() => setStep("reset")}>
                  <RotateCcw className="size-4" />
                  Reset to default
                </Button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <Button variant="outline" onClick={close}>
                  Cancel
                </Button>
                <Button
                  disabled={!changes.length && !scopeChanged}
                  onClick={() => setStep("confirm")}
                >
                  Review {changes.length + (scopeChanged ? 1 : 0) || ""} change
                  {changes.length + (scopeChanged ? 1 : 0) === 1 ? "" : "s"}
                </Button>
              </div>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => setStep("edit")}>
                Back
              </Button>
              {step === "confirm" ? (
                <Button
                  onClick={() =>
                    onSave({
                      key: role.key,
                      label: role.label,
                      permissions: changes.map((c) => ({
                        module: c.module,
                        ...levelFlags(picked[c.module]),
                      })),
                      dataScope: scopeChanged
                        ? (newScope as DataScope)
                        : undefined,
                    })
                  }
                >
                  Save changes
                </Button>
              ) : (
                <Button
                  variant="destructive"
                  onClick={() => onReset({ key: role.key, label: role.label })}
                >
                  Reset to default
                </Button>
              )}
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function ChangeList({
  changes,
  extra,
  empty,
}: {
  changes: Change[]
  extra: string | null
  empty?: string
}) {
  if (!changes.length && !extra)
    return <p className="text-sm text-muted-foreground">{empty}</p>
  return (
    <ul className="divide-y rounded-md border text-sm">
      {extra && <li className="px-3 py-2 font-medium">{extra}</li>}
      {changes.map((c) => (
        <li
          key={c.module}
          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
        >
          <span className="font-medium">{c.label}</span>
          <span className="text-muted-foreground">
            {c.from} → <span className="text-foreground">{c.to}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
