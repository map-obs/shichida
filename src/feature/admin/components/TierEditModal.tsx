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
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useUpdateTier } from "../hooks/useAdmin"
import { tierFormSchema, type TierFormValues } from "../types"

type NumberKey =
  | "min"
  | "months"
  | "minReferrals"
  | "minSocialPosts"
  | "discountPct"

const NUMBER_FIELDS: { name: NumberKey; label: string; max?: number }[] = [
  { name: "min", label: "Point threshold" },
  { name: "months", label: "Months attended" },
  { name: "minReferrals", label: "Referrals needed" },
  { name: "minSocialPosts", label: "Social posts needed" },
  { name: "discountPct", label: "Next-payment discount %", max: 100 },
]

export function TierEditButton({
  name,
  min,
  months,
  minReferrals,
  minSocialPosts,
  discountPct,
  discount,
  benefits,
}: {
  name: string
  min: number
  months: number
  minReferrals: number
  minSocialPosts: number
  discountPct: number
  discount: string
  benefits: string[]
}) {
  const [open, setOpen] = useState(false)
  const initial = (): TierFormValues => ({
    min,
    months,
    minReferrals,
    minSocialPosts,
    discountPct,
    discount,
    benefits: benefits.join("\n"),
    // Every tier is confirmed; saving keeps it that way.
    pending: false,
  })
  const form = useForm<TierFormValues>({
    resolver: zodResolver(tierFormSchema),
    defaultValues: initial(),
  })
  const save = useUpdateTier(() => setOpen(false))
  const formId = `tier-${name}`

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
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit {name} tier</DialogTitle>
            <DialogDescription>
              Thresholds and discounts stay configurable until the business
              confirms them.
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form
              id={formId}
              className="space-y-4"
              onSubmit={form.handleSubmit((v) =>
                save.mutate({
                  name,
                  input: {
                    min: v.min,
                    months: v.months,
                    minReferrals: v.minReferrals,
                    minSocialPosts: v.minSocialPosts,
                    discountPct: v.discountPct,
                    discount: v.discount,
                    benefits: v.benefits
                      .split("\n")
                      .map((b) => b.trim())
                      .filter(Boolean),
                    pending: v.pending,
                  },
                })
              )}
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {NUMBER_FIELDS.map((f) => (
                  <FormField
                    key={f.name}
                    control={form.control}
                    name={f.name}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{f.label}</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={f.name === "min" ? undefined : 0}
                            max={f.max}
                            value={Number.isNaN(field.value) ? "" : field.value}
                            onChange={(e) =>
                              field.onChange(Number(e.target.value))
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
                <FormField
                  control={form.control}
                  name="discount"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Discount (wording shown to parents)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. 5% off the next payment"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="benefits"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Benefits (one per line)</FormLabel>
                    <FormControl>
                      <Textarea className="min-h-[100px]" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={formId} disabled={save.isPending}>
              {save.isPending ? "Saving…" : "Save tier"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
