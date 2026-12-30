import { useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ConfirmDialog } from "@/components/ConfirmDialog"
import { Checkbox } from "@/components/ui/checkbox"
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
import { DOW_FULL_NAMES } from "@/lib/format"
import {
  generateSlots,
  ROOM_COLOURS,
  type TimeSlot,
} from "@/lib/branch-schedule"
import { cn } from "@/lib/utils"
import {
  branchFormSchema,
  type BranchFormValues,
  type BranchInput,
  type RoomInput,
} from "../types"

const WEEK = [1, 2, 3, 4, 5, 6, 0]

const Req = () => <span className="text-destructive">*</span>

/** Create or edit a branch: name, short code, address, operating days, time slots and break. */
export function BranchFormButton({
  existing,
  onSave,
}: {
  existing?: BranchInput & { id: string }
  onSave: (input: BranchInput, existingId?: string) => void
}) {
  const [open, setOpen] = useState(false)
  const initial = (): BranchFormValues =>
    existing
      ? {
          name: existing.name,
          short: existing.short,
          address: existing.address ?? "",
          phone: existing.phone ?? "",
          teaching: existing.teaching,
          operatingDays: existing.operatingDays,
          timeSlots: existing.timeSlots,
          breakMinutes: existing.breakMinutes,
        }
      : {
          name: "",
          short: "",
          address: "",
          phone: "",
          teaching: true,
          operatingDays: [2, 3, 4, 5, 6],
          timeSlots: generateSlots("09:30", 6, 40),
          breakMinutes: 40,
        }
  const form = useForm<BranchFormValues>({
    resolver: zodResolver(branchFormSchema),
    defaultValues: initial(),
  })
  const [teaching, operatingDays, timeSlots, breakMinutes] = useWatch({
    control: form.control,
    name: ["teaching", "operatingDays", "timeSlots", "breakMinutes"],
  })
  const setSlots = (s: TimeSlot[]) => form.setValue("timeSlots", s)
  const setSlot = (i: number, k: keyof TimeSlot, v: string) =>
    setSlots(timeSlots.map((s, j) => (j === i ? { ...s, [k]: v } : s)))
  const formId = `branch-${existing?.id ?? "new"}`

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
        {existing ? "Edit" : "New branch"}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {existing ? `Edit ${existing.name}` : "New branch"}
            </DialogTitle>
            <DialogDescription>
              Operating days and 50-minute time slots are per branch.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form
              id={formId}
              className="space-y-4"
              onSubmit={form.handleSubmit((v) => {
                onSave(v, existing?.id)
                setOpen(false)
              })}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Branch name <Req />
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Yangon" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="short"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Short code (starts each Student ID) <Req />
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. YGN"
                          disabled={!!existing}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Address (DA report footer)</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={teaching}
                  onCheckedChange={(c) => form.setValue("teaching", c === true)}
                />
                Runs classes (uncheck for Head Office)
              </label>

              {teaching && (
                <>
                  <div className="space-y-2">
                    <Label>Operating days</Label>
                    <div className="flex flex-wrap gap-3">
                      {WEEK.map((d) => (
                        <label
                          key={d}
                          className="flex items-center gap-1.5 text-sm"
                        >
                          <Checkbox
                            checked={operatingDays.includes(d)}
                            onCheckedChange={(c) =>
                              form.setValue(
                                "operatingDays",
                                c === true
                                  ? [...operatingDays, d]
                                  : operatingDays.filter((x) => x !== d)
                              )
                            }
                          />
                          {DOW_FULL_NAMES[d].slice(0, 3)}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`${formId}-break`}>
                      Break between classes (minutes)
                    </Label>
                    <div className="flex flex-wrap items-center gap-2">
                      <Input
                        id={`${formId}-break`}
                        type="number"
                        className="w-24"
                        value={Number.isNaN(breakMinutes) ? "" : breakMinutes}
                        onChange={(e) =>
                          form.setValue("breakMinutes", Number(e.target.value))
                        }
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setSlots(
                            generateSlots(
                              timeSlots[0]?.start ?? "09:30",
                              Math.max(timeSlots.length, 1),
                              breakMinutes
                            )
                          )
                        }
                      >
                        Rebuild slots from the first one
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Time slots (50 minutes each)</Label>
                    <div className="flex flex-col gap-1.5">
                      {timeSlots.map((s, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <Input
                            type="time"
                            className="w-32"
                            value={s.start}
                            onChange={(e) =>
                              setSlot(i, "start", e.target.value)
                            }
                          />
                          <span className="text-sm text-muted-foreground">
                            to
                          </span>
                          <Input
                            type="time"
                            className="w-32"
                            value={s.end}
                            onChange={(e) => setSlot(i, "end", e.target.value)}
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              setSlots(timeSlots.filter((_, j) => j !== i))
                            }
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="self-start"
                        onClick={() => {
                          const last = timeSlots[timeSlots.length - 1]
                          const next = last
                            ? generateSlots(last.start, 2, breakMinutes)[1]
                            : { start: "09:30", end: "10:20" }
                          setSlots([...timeSlots, next])
                        }}
                      >
                        <Plus /> Add slot
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </form>
          </Form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={formId}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

const CUSTOM = "__custom"

/** Add or edit one colour room. */
export function RoomButton({
  branchId,
  room,
  onSave,
  onDelete,
}: {
  branchId: string
  room?: { id: string; name: string; colour: string; active: boolean }
  onSave: (branchId: string, room: RoomInput) => void
  onDelete: (branchId: string, roomId: string, name: string) => void
}) {
  const [open, setOpen] = useState(false)
  const unused = ROOM_COLOURS[0]
  const [name, setName] = useState(room?.name ?? unused.name)
  const [colour, setColour] = useState(room?.colour ?? unused.colour)
  const [active, setActive] = useState(room?.active ?? true)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const isPreset = ROOM_COLOURS.some((c) => c.name === name)

  const chip =
    "inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium hover:border-primary"

  return (
    <>
      {room ? (
        <button
          type="button"
          className={cn(chip, !room.active && "opacity-50")}
          onClick={() => setOpen(true)}
        >
          <span
            className="inline-block size-2.5 rounded-[3px]"
            style={{ background: room.colour }}
          />
          {room.name}
          {room.active ? "" : " (closed)"}
        </button>
      ) : (
        <button type="button" className={chip} onClick={() => setOpen(true)}>
          + Room
        </button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{room ? `Room ${room.name}` : "New room"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor={`room-${room?.id ?? branchId}-name`}>
                Name <Req />
              </Label>
              <NativeSelect
                id={`room-${room?.id ?? branchId}-name`}
                className="w-full"
                value={isPreset ? name : CUSTOM}
                onChange={(e) => {
                  const c = ROOM_COLOURS.find((x) => x.name === e.target.value)
                  if (c) {
                    setName(c.name)
                    setColour(c.colour)
                  } else setName("")
                }}
              >
                {ROOM_COLOURS.map((c) => (
                  <NativeSelectOption key={c.name} value={c.name}>
                    {c.name}
                  </NativeSelectOption>
                ))}
                <NativeSelectOption value={CUSTOM}>
                  Other name…
                </NativeSelectOption>
              </NativeSelect>
              {!isPreset && (
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor={`room-${room?.id ?? branchId}-colour`}>
                Colour
              </Label>
              <Input
                id={`room-${room?.id ?? branchId}-colour`}
                type="color"
                className="h-9 p-1"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
              />
            </div>
            {room && (
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={active}
                  onCheckedChange={(c) => setActive(c === true)}
                />
                Open for classes
              </label>
            )}
          </div>
          <DialogFooter>
            {room && (
              <Button
                variant="outline"
                className="mr-auto text-destructive"
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2 />
                Delete room
              </Button>
            )}
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                onSave(branchId, { id: room?.id, name, colour, active })
                setOpen(false)
              }}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {room && (
        <ConfirmDialog
          open={confirmDelete}
          onOpenChange={setConfirmDelete}
          title={`Delete the ${room.name} room?`}
          description="Only possible when no class is scheduled in it. This can't be undone — to stop using a room but keep it, untick Active instead."
          confirmLabel="Delete room"
          onConfirm={() => {
            setConfirmDelete(false)
            setOpen(false)
            onDelete(branchId, room.id, room.name)
          }}
        />
      )}
    </>
  )
}

/** Delete a branch nothing depends on yet (the API refuses, with the reason, otherwise). */
export function BranchDeleteButton({
  branch,
  onDelete,
}: {
  branch: { id: string; name: string; staff: number; classes: number }
  onDelete: (branch: { id: string; name: string }) => void
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        className="text-destructive"
        onClick={() => setOpen(true)}
      >
        <Trash2 />
        Delete
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`Delete ${branch.name}?`}
        description={
          branch.staff || branch.classes
            ? `${branch.name} has ${branch.staff} active staff and ${branch.classes} active classes, so it can't be deleted until they move. To retire a branch with history, edit it and turn it off instead.`
            : `The branch and its rooms are removed permanently. This only works when no staff, classes, students, parents or inquiries belong to it.`
        }
        confirmLabel="Delete branch"
        onConfirm={() => {
          setOpen(false)
          onDelete(branch)
        }}
      />
    </>
  )
}
