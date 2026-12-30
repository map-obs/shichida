import { useState } from "react"
import { LogOut } from "lucide-react"
import Link from "next/link"
import { ConfirmDialog } from "@/components/ConfirmDialog"
import { SidebarFooter, useSidebar } from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useProfile } from "@/feature/profile/hooks/useProfile"
import { BASE_URL } from "@/api/client"
import { cn } from "@/lib/utils"

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function getProfileImageUrl(profileImage: string | null) {
  if (!profileImage) return ""
  if (profileImage.startsWith("http")) return profileImage
  return `${BASE_URL}/${profileImage}`
}

export function SidebarUserFooter() {
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"
  const { data: profile } = useProfile()

  const name = profile?.fullName ?? "User"
  const role = profile?.role?.name ?? ""
  const initials = getInitials(name)
  const imageUrl = getProfileImageUrl(profile?.profileImage ?? null)
  const [confirmLogout, setConfirmLogout] = useState(false)

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
    window.location.href = "/auth/login"
  }

  return (
    <>
      <SidebarFooter
        className={cn(
          "border-t border-border px-3 py-3",
          isCollapsed && "px-0"
        )}
      >
        <div
          className={cn(
            "flex items-center gap-3",
            isCollapsed && "justify-center"
          )}
        >
          <Link
            href="/account"
            title="My account"
            aria-label={`My account — ${name}`}
            className={cn(
              "-m-1 flex min-w-0 items-center gap-3 rounded-lg p-1 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
              isCollapsed ? "flex-none" : "flex-1"
            )}
          >
            <Avatar className="h-9 w-9 shrink-0">
              <AvatarImage src={imageUrl} alt={name} />
              <AvatarFallback className="bg-primary text-sm text-primary-foreground">
                {initials}
              </AvatarFallback>
            </Avatar>
            {!isCollapsed && (
              <div className="min-w-0 flex-1 text-left">
                <p className="truncate text-sm font-semibold text-foreground">
                  {name}
                </p>
                <p className="truncate text-xs text-muted-foreground">{role}</p>
              </div>
            )}
          </Link>

          {!isCollapsed && (
            <>
              <button
                onClick={() => setConfirmLogout(true)}
                aria-label="Sign out"
                title="Sign out"
                className="shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </SidebarFooter>
      <ConfirmDialog
        open={confirmLogout}
        onOpenChange={setConfirmLogout}
        title="Sign out?"
        description="Are you sure want to logout?"
        confirmLabel="Sign out"
        variant="default"
        onConfirm={handleLogout}
      />
    </>
  )
}
