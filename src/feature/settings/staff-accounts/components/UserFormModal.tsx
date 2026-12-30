import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ConfirmDialog } from "@/components/ConfirmDialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { STAFF_ROLE_LABEL } from "@/lib/status"
import type { DataScope, Role, UserInput, UserFormValues } from "../types"
import { userFormSchema } from "../types"
import { DATA_SCOPE_LABEL } from "@/feature/admin/labels"

type Existing = UserInput & { id: string; active: boolean }

const STAFF_DATA_SCOPES: DataScope[] = [
  "ALL_BRANCHES",
  "OWN_BRANCH",
  "OWN_CLASSES",
]

const Req = () => <span className="text-destructive">*</span>
const Opt = () => (
  <span className="font-normal text-muted-foreground">Optional</span>
)

/** Create or edit a staff account. Instructors also get a nickname and a timetable colour. */
export function UserFormButton({
  existing,
  branches,
  roles = [],
  headInstructors = [],
  onSave,
}: {
  existing?: Existing
  branches: { id: string; label: string }[]
  /** Head Instructors an instructor can be assigned to (their evaluator). */
  headInstructors?: { id: string; name: string }[]
  /** Roles for the per-person override; empty hides the field. */
  roles?: { key: string; label: string }[]
  onSave: (payload: {
    id?: string
    password?: string
    input: UserInput
  }) => void
}) {
  const [open, setOpen] = useState(false)
  const initial = (): UserFormValues => ({
    name: existing?.name ?? "",
    nameMm: existing?.nameMm ?? "",
    email: existing?.email ?? "",
    password: "",
    role: existing?.role ?? "CS",
    title: existing?.title ?? "",
    branchId: existing ? (existing.branchId ?? "") : (branches[0]?.id ?? ""),
    shortCode: existing?.shortCode ?? "",
    nickname: existing?.nickname ?? "",
    timetableColor: existing?.timetableColor ?? "",
    permissionSetKey: existing?.permissionSetKey ?? "",
    dataScopeOverride: existing?.dataScopeOverride ?? "",
    extraBranchIds: existing?.extraBranchIds ?? [],
    joinDate: existing?.joinDate?.slice(0, 10) ?? "",
    assignedHiId: existing?.assignedHiId ?? "",
    starLevel: String(existing?.starLevel ?? 0),
  })
  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: initial(),
  })
  const [name, email, password, role] = useWatch({
    control: form.control,
    name: ["name", "email", "password", "role"],
  })
  const homeBranch = useWatch({ control: form.control, name: "branchId" })
  const teaches = role === "HI" || role === "INSTRUCTOR"
  const formId = `user-${existing?.id ?? "new"}`

  const onSubmit = (v: UserFormValues) => {
    onSave({
      id: existing?.id,
      password: v.password,
      input: {
        name: v.name,
        nameMm: v.nameMm,
        email: v.email,
        role: v.role as Role,
        title: v.title,
        branchId: v.branchId || null,
        nickname: v.nickname,
        shortCode: v.shortCode,
        timetableColor: v.timetableColor,
        permissionSetKey: v.permissionSetKey || null,
        dataScopeOverride: (v.dataScopeOverride || null) as DataScope | null,
        extraBranchIds: v.extraBranchIds.filter((b) => b !== v.branchId),
        joinDate: v.joinDate || null,
        assignedHiId: v.role === "INSTRUCTOR" ? v.assignedHiId || null : null,
        starLevel: Number(v.starLevel) || 0,
      },
    })
    setOpen(false)
  }

  return (
    <>
      <Button
        size="sm"
        variant={existing ? "outline" : "default"}
        onClick={() => {
          form.reset(initial())
          setOpen(true)
        }}
      >
        {existing ? "Edit" : "New staff account"}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {existing ? `Edit ${existing.name}` : "New staff account"}
            </DialogTitle>
            <DialogDescription>
              The job title sets the permission set and data scope
              automatically.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form
              id={formId}
              onSubmit={form.handleSubmit(onSubmit)}
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Full name (English) <Req />
                    </FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nameMm"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Full name (Myanmar) <Opt />
                    </FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Email (login) <Req />
                    </FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {!existing && (
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Starting password <Req />
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          autoComplete="new-password"
                          placeholder="At least 8 characters"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control}
                name="role"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Job title <Req />
                    </FormLabel>
                    <FormControl>
                      <NativeSelect className="w-full" {...field}>
                        {Object.entries(STAFF_ROLE_LABEL).map(([k, v]) => (
                          <NativeSelectOption key={k} value={k}>
                            {v}
                          </NativeSelectOption>
                        ))}
                      </NativeSelect>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Position (as on the Employee List) <Opt />
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g. Assistant Center Manager"
                        {...field}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="branchId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Home branch</FormLabel>
                    <FormControl>
                      <NativeSelect className="w-full" {...field}>
                        <NativeSelectOption value="">
                          — none —
                        </NativeSelectOption>
                        {branches.map((b) => (
                          <NativeSelectOption key={b.id} value={b.id}>
                            {b.label}
                          </NativeSelectOption>
                        ))}
                      </NativeSelect>
                    </FormControl>
                  </FormItem>
                )}
              />
              {branches.length > 1 && (
                <FormField
                  control={form.control}
                  name="extraBranchIds"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Extra branches <Opt />
                      </FormLabel>
                      <div className="flex flex-wrap gap-x-4 gap-y-2 rounded-md border border-border p-2.5">
                        {branches
                          .filter((b) => b.id !== homeBranch)
                          .map((b) => {
                            const checked = field.value.includes(b.id)
                            return (
                              <label
                                key={b.id}
                                className="flex items-center gap-2 text-sm"
                              >
                                <Checkbox
                                  checked={checked}
                                  onCheckedChange={(on) =>
                                    field.onChange(
                                      on
                                        ? [...field.value, b.id]
                                        : field.value.filter((x) => x !== b.id)
                                    )
                                  }
                                />
                                {b.label}
                              </label>
                            )
                          })}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        They also see and work on these branches&apos; data (with
                        the same role).
                      </p>
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control}
                name="dataScopeOverride"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Data scope <Opt />
                    </FormLabel>
                    <FormControl>
                      <NativeSelect className="w-full" {...field}>
                        <NativeSelectOption value="">
                          Default for the job title
                        </NativeSelectOption>
                        {STAFF_DATA_SCOPES.map((d) => (
                          <NativeSelectOption key={d} value={d}>
                            {DATA_SCOPE_LABEL[d] ?? d}
                          </NativeSelectOption>
                        ))}
                      </NativeSelect>
                    </FormControl>
                    <p className="text-xs text-muted-foreground">
                      Which branches&apos; data this person sees — e.g. a Sale
                      limited to their own branch while head-office sales see
                      all branches.
                    </p>
                  </FormItem>
                )}
              />
              {roles.length > 0 && (
                <FormField
                  control={form.control}
                  name="permissionSetKey"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Role (permissions) <Opt />
                      </FormLabel>
                      <FormControl>
                        <NativeSelect className="w-full" {...field}>
                          <NativeSelectOption value="">
                            Default for the job title
                          </NativeSelectOption>
                          {roles.map((r) => (
                            <NativeSelectOption key={r.key} value={r.key}>
                              {r.label}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                      </FormControl>
                      <p className="text-xs text-muted-foreground">
                        Overrides the job title&apos;s role for this person
                        only.
                      </p>
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control}
                name="shortCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      Short code <Opt />
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. YMH" {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />
              {teaches && (
                <>
                  <FormField
                    control={form.control}
                    name="nickname"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Nickname (timetable, reports) <Opt />
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Shein" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="joinDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Join date (teaching start) <Opt />
                        </FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="starLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Current star level</FormLabel>
                        <NativeSelect className="w-full" {...field}>
                          {["0", "1", "2", "3"].map((n) => (
                            <NativeSelectOption key={n} value={n}>
                              {n === "0" ? "0" : "★".repeat(Number(n))}
                            </NativeSelectOption>
                          ))}
                        </NativeSelect>
                      </FormItem>
                    )}
                  />
                  {role === "INSTRUCTOR" && (
                    <FormField
                      control={form.control}
                      name="assignedHiId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>
                            Assigned Head Instructor (evaluator) <Opt />
                          </FormLabel>
                          <NativeSelect className="w-full" {...field}>
                            <NativeSelectOption value="">
                              — Any HI of the branch
                            </NativeSelectOption>
                            {headInstructors
                              .filter((h) => h.id !== existing?.id)
                              .map((h) => (
                                <NativeSelectOption key={h.id} value={h.id}>
                                  {h.name}
                                </NativeSelectOption>
                              ))}
                          </NativeSelect>
                        </FormItem>
                      )}
                    />
                  )}
                  <FormField
                    control={form.control}
                    name="timetableColor"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Timetable colour</FormLabel>
                        <FormControl>
                          <Input
                            type="color"
                            className="h-9 p-1"
                            value={field.value || "#3b82f6"}
                            onChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </>
              )}
            </form>
          </Form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              form={formId}
              disabled={
                !name.trim() ||
                !email.trim() ||
                (!existing && password.length < 8)
              }
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

export function UserStatusButtons({
  id,
  name,
  active,
  self,
  onResetPassword,
  onSetActive,
}: {
  id: string
  name: string
  active: boolean
  self: boolean
  onResetPassword: (p: { id: string; name: string; password: string }) => void
  onSetActive: (p: { id: string; name: string; active: boolean }) => void
}) {
  const [pwOpen, setPwOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pw, setPw] = useState("")

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setPwOpen(true)}
      >
        Reset password
      </Button>
      <Dialog open={pwOpen} onOpenChange={setPwOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Reset password — {name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-1.5">
            <Label htmlFor={`pw-${id}`}>
              New password (at least 8 characters){" "}
              <span className="text-destructive">*</span>
            </Label>
            <Input
              id={`pw-${id}`}
              type="password"
              autoComplete="new-password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setPwOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={pw.length < 8}
              onClick={() => {
                onResetPassword({ id, name, password: pw })
                setPw("")
                setPwOpen(false)
              }}
            >
              Reset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {!self && (
        <Button
          size="sm"
          variant={active ? "destructive" : "outline"}
          onClick={() =>
            active
              ? setConfirmOpen(true)
              : onSetActive({ id, name, active: true })
          }
        >
          {active ? "Deactivate" : "Reactivate"}
        </Button>
      )}
      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={`Deactivate ${name}?`}
        description="They won't be able to log in or receive new leads."
        confirmLabel="Deactivate"
        onConfirm={() => {
          setConfirmOpen(false)
          onSetActive({ id, name, active: false })
        }}
      />
    </>
  )
}
