import { useState } from "react"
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
import type { DataScope, Role } from "@/feature/settings/staff-accounts/types"
import type { PermissionSet, UpdateJobTitleMappingInput } from "../types"
import { DATA_SCOPES } from "../types"
import { DATA_SCOPE_LABEL } from "../labels"
import { Note } from "./AdminFormBits"

export function JobTitleMappingButton({
  jobTitle,
  jobTitleLabel,
  permissionSet: initialSet,
  dataScope: initialScope,
  roles,
  onSave,
}: {
  jobTitle: Role
  /** The job title as people say it (never the code). */
  jobTitleLabel: string
  permissionSet: PermissionSet
  dataScope: DataScope
  /** Every role (built-in and custom) to choose from. */
  roles: { key: string; label: string }[]
  onSave: (input: UpdateJobTitleMappingInput) => void
}) {
  const [open, setOpen] = useState(false)
  const [permissionSet, setPermissionSet] = useState(initialSet)
  const [dataScope, setDataScope] = useState(initialScope)

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          setPermissionSet(initialSet)
          setDataScope(initialScope)
          setOpen(true)
        }}
      >
        Edit
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change the role for a job title</DialogTitle>
            <DialogDescription>{jobTitleLabel}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor={`ps-${jobTitle}`}>Role</Label>
              <NativeSelect
                id={`ps-${jobTitle}`}
                className="w-full"
                value={permissionSet}
                onChange={(e) =>
                  setPermissionSet(e.target.value as PermissionSet)
                }
              >
                {roles.map((r) => (
                  <NativeSelectOption key={r.key} value={r.key}>
                    {r.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`ds-${jobTitle}`}>Which records they see</Label>
              <NativeSelect
                id={`ds-${jobTitle}`}
                className="w-full"
                value={dataScope}
                onChange={(e) => setDataScope(e.target.value as DataScope)}
              >
                {DATA_SCOPES.map((d) => (
                  <NativeSelectOption key={d} value={d}>
                    {DATA_SCOPE_LABEL[d] ?? d}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </div>
            <Note info>
              Takes effect for anyone with this job title from their next page
              load. Written to the audit log.
            </Note>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                onSave({ jobTitle, permissionSet, dataScope })
                setOpen(false)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
