import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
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
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useUpdateSetting } from "../hooks/useAdmin"
import { settingFormSchema, type SettingFormValues } from "../types"
import { Note } from "./AdminFormBits"
import { JOB_TITLE_LABEL } from "../labels"

/** Settings that hold a list of roles, edited as checkboxes; the choices each one allows. */
const ROLE_SETTINGS: Record<string, string[]> = {
  // Customer Service enters Special / Emergency cases and never decides them.
  specialDecideRoles: ["CEO", "CO", "ADMIN", "CENTER_MANAGER"],
}

function RolePicker({
  choices,
  value,
  onChange,
}: {
  choices: string[]
  value: string
  onChange: (v: string) => void
}) {
  let picked: string[] = []
  try {
    const parsed: unknown = JSON.parse(value)
    if (Array.isArray(parsed)) picked = parsed.map(String)
  } catch {
    picked = []
  }
  const toggle = (role: string, on: boolean) =>
    onChange(
      JSON.stringify(
        choices.filter((r) => (r === role ? on : picked.includes(r)))
      )
    )
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {choices.map((role) => (
        <label
          key={role}
          className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm"
        >
          <Checkbox
            checked={picked.includes(role)}
            onCheckedChange={(v) => toggle(role, v === true)}
          />
          {JOB_TITLE_LABEL[role] ?? role}
        </label>
      ))}
    </div>
  )
}

export function SettingEditButton({
  settingKey,
  label,
  value,
  help,
}: {
  settingKey: string
  label: string
  value: string | number | boolean | Record<string, unknown> | unknown[]
  help?: string | null
}) {
  const [open, setOpen] = useState(false)
  const roleChoices = ROLE_SETTINGS[settingKey]
  const isObject = typeof value === "object" && value !== null
  const valueType = typeof value
  const initial = (): SettingFormValues => ({
    value: isObject ? JSON.stringify(value, null, 2) : String(value),
    // Every rule is confirmed; saving keeps it that way.
    pending: false,
  })
  const form = useForm<SettingFormValues>({
    resolver: zodResolver(settingFormSchema),
    defaultValues: initial(),
  })
  const save = useUpdateSetting(() => setOpen(false))

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => {
          form.reset(initial())
          setOpen(true)
        }}
      >
        Edit
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit rule</DialogTitle>
            <DialogDescription>{label}</DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form
              id={`setting-${settingKey}`}
              className="space-y-4"
              onSubmit={form.handleSubmit((v) =>
                save.mutate({ key: settingKey, label, ...v })
              )}
            >
              <FormField
                control={form.control}
                name="value"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {roleChoices ? "Roles" : "Value"}
                      {roleChoices
                        ? ""
                        : valueType === "number"
                          ? " (number)"
                          : isObject
                            ? " (JSON)"
                            : ""}
                    </FormLabel>
                    <FormControl>
                      {roleChoices ? (
                        <RolePicker
                          choices={roleChoices}
                          value={field.value}
                          onChange={field.onChange}
                        />
                      ) : isObject ? (
                        <Textarea rows={6} className="font-mono" {...field} />
                      ) : (
                        <Input {...field} />
                      )}
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {help && <Note info>{help}</Note>}
            </form>
          </Form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              form={`setting-${settingKey}`}
              disabled={save.isPending}
            >
              {save.isPending ? "Saving…" : "Save rule"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
