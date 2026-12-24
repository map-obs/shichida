"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useChangePassword } from "../hooks/useProfile"

export function ChangePasswordCard() {
  const { mutate, isPending } = useChangePassword()
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (newPassword.length < 8) {
      toast.error("The new password needs at least 8 characters.")
      return
    }
    if (newPassword !== confirmPassword) {
      toast.error("The two new passwords do not match.")
      return
    }
    mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          setCurrentPassword("")
          setNewPassword("")
          setConfirmPassword("")
        },
      }
    )
  }

  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <h2 className="text-base font-semibold text-foreground">Change password</h2>
      <p className="mt-0.5 text-sm text-muted-foreground">
        At least 8 characters. You stay signed in on this device.
      </p>
      <form onSubmit={submit} className="mt-5 max-w-sm space-y-4">
        <label className="block space-y-1.5 text-sm font-medium">
          <span>Current password <span className="text-destructive">*</span></span>
          <Input
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            disabled={isPending}
          />
        </label>
        <label className="block space-y-1.5 text-sm font-medium">
          <span>New password <span className="text-destructive">*</span></span>
          <Input
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            disabled={isPending}
          />
        </label>
        <label className="block space-y-1.5 text-sm font-medium">
          <span>New password again <span className="text-destructive">*</span></span>
          <Input
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isPending}
          />
        </label>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving…" : "Change password"}
        </Button>
      </form>
    </section>
  )
}
