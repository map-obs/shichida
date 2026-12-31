import { useState } from "react"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ConfirmDialog } from "@/components/ConfirmDialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import type {
  CreateRoleInput,
  PermissionSetView,
  UpdateRoleInput,
} from "../types"

/** Create a custom role, or rename/describe an existing one. */
export function RoleFormButton({
  existing,
  roles,
  onCreate,
  onUpdate,
}: {
  existing?: PermissionSetView
  /** For "copy permissions from" (create only). */
  roles: PermissionSetView[]
  onCreate: (input: CreateRoleInput) => void
  onUpdate: (input: UpdateRoleInput) => void
}) {
  const [open, setOpen] = useState(false)
  const [label, setLabel] = useState("")
  const [description, setDescription] = useState("")
  const [copyFrom, setCopyFrom] = useState("")

  const start = () => {
    setLabel(existing?.label ?? "")
    setDescription(existing?.description ?? "")
    setCopyFrom("")
    setOpen(true)
  }
  const save = () => {
    if (existing) {
      onUpdate({ key: existing.key, label, description })
    } else {
      onCreate({ label, description, copyFrom: copyFrom || undefined })
    }
    setOpen(false)
  }

  return (
    <>
      {existing ? (
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={start}
          aria-label={`Rename ${existing.label}`}
        >
          <Pencil />
        </Button>
      ) : (
        <Button size="sm" onClick={start}>
          <Plus />
          New role
        </Button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{existing ? `Edit role` : "New role"}</DialogTitle>
            <DialogDescription>
              {existing
                ? "Rename the role or change its description. Its permissions are edited in the matrix."
                : "A role is a set of permissions. After creating it, tick what it can do in the matrix, then assign it to job titles or to individual staff."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="role-label">
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="role-label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. Branch accountant"
                maxLength={60}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="role-desc">
                Description{" "}
                <span className="font-normal text-muted-foreground">
                  Optional
                </span>
              </Label>
              <Textarea
                id="role-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                maxLength={300}
              />
            </div>
            {!existing && (
              <div className="space-y-1.5">
                <Label htmlFor="role-copy">
                  Start with the permissions of{" "}
                  <span className="font-normal text-muted-foreground">
                    Optional
                  </span>
                </Label>
                <NativeSelect
                  id="role-copy"
                  className="w-full"
                  value={copyFrom}
                  onChange={(e) => setCopyFrom(e.target.value)}
                >
                  <NativeSelectOption value="">
                    Nothing (no access)
                  </NativeSelectOption>
                  {roles.map((r) => (
                    <NativeSelectOption key={r.key} value={r.key}>
                      {r.label}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={save} disabled={!label.trim()}>
              {existing ? "Save" : "Create role"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

/** Delete an unused custom role (confirmed first). */
export function RoleDeleteButton({
  role,
  onDelete,
}: {
  role: PermissionSetView
  onDelete: (input: { key: string; label: string }) => void
}) {
  const [open, setOpen] = useState(false)
  const inUse = role.jobTitles.length > 0 || role.staffCount > 0
  return (
    <>
      <Button
        size="icon-sm"
        variant="ghost"
        onClick={() => setOpen(true)}
        disabled={inUse}
        title={
          inUse
            ? "In use — reassign its job titles and staff first"
            : `Delete ${role.label}`
        }
        aria-label={`Delete ${role.label}`}
      >
        <Trash2 className="text-destructive" />
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`Delete the "${role.label}" role?`}
        description="Its permissions are removed too. This can't be undone."
        confirmLabel="Delete"
        onConfirm={() => {
          onDelete({ key: role.key, label: role.label })
          setOpen(false)
        }}
      />
    </>
  )
}
