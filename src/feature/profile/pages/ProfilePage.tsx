"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { BASE_URL } from "@/api/client"
import { useProfile } from "../hooks/useProfile"
import { fmtPhone } from "@/lib/phone"
import { ChangePasswordCard } from "../components/ChangePasswordCard"

function getInitials(name?: string | null) {
  return (name ?? "").split(" ").filter(Boolean).map((n) => n[0]).join("").toUpperCase().slice(0, 2)
}

function getProfileImageUrl(profileImage: string | null) {
  if (!profileImage) return ""
  if (profileImage.startsWith("http")) return profileImage
  return `${BASE_URL}/${profileImage}`
}

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-[12rem_1fr]">
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="min-w-0 font-medium break-words">{value || "—"}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ProfilePage() {
  const { data: profile, isLoading, isError } = useProfile()

  if (isLoading) {
    return <main className="mx-auto w-full max-w-3xl space-y-4 p-6"><Skeleton className="h-24 w-full" /><Skeleton className="h-64 w-full" /></main>
  }

  if (isError || !profile) {
    return <main className="mx-auto w-full max-w-3xl p-6"><div className="rounded-lg border border-destructive/30 bg-card p-6 text-sm text-destructive">Unable to load your account details. Please sign in again and try again.</div></main>
  }

  const roleName = profile.role?.name || "User"
  const isActive = profile.active !== false

  return (
    <main className="mx-auto w-full max-w-3xl space-y-4 p-6">
      <section className="rounded-lg border border-border bg-card p-6">
        <div className="flex items-center gap-4">
          <Avatar className="size-14">
            <AvatarImage src={getProfileImageUrl(profile.profileImage)} alt={profile.fullName} />
            <AvatarFallback className="bg-primary text-lg text-primary-foreground">{getInitials(profile.fullName)}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="truncate text-lg font-bold text-foreground">{profile.fullName}</div>
            <div className="truncate text-sm text-muted-foreground">{profile.email}</div>
            <div className="mt-1"><span className="inline-flex rounded-full bg-brand-blue-soft px-2 py-0.5 text-xs font-medium text-brand-blue">{roleName}</span></div>
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-border bg-card p-6">
        <h2 className="mb-4 text-base font-semibold text-foreground">Account</h2>
        <Rows rows={[
          ["Full name", profile.fullName],
          ["Username", profile.username],
          ["Email (login)", profile.email],
          ["Phone", fmtPhone(profile.phone)],
          ["Company", profile.companyName],
          [
            "Status",
            <Badge
              key="account-status"
              className={isActive
                ? "gap-[5px] border-[#bfe0cd] bg-brand-green-soft text-[#125e39]"
                : "gap-[5px] border-[#f3c4b9] bg-brand-red-soft text-[#8e2b1f]"}
            >
              <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
              {isActive ? "Active" : "Deactivated"}
            </Badge>,
          ],
        ]} />
      </section>

      <section className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-base font-semibold text-foreground">Access</h2>
        <p className="mt-0.5 mb-4 text-sm text-muted-foreground">Set by your administrator under roles and permissions.</p>
        <Rows rows={[
          ["Role", roleName],
          ["Root modules", profile.rootModules?.join(", ")],
          ["Permissions", `${profile.permissions?.length ?? 0} permissions`],
        ]} />
      </section>

      <ChangePasswordCard />
    </main>
  )
}
