"use client"

import { useEffect, useSyncExternalStore } from "react"
import { useRouter } from "next/navigation"
import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/layout/AppSidebar"

const subscribe = () => () => {}
const getSnapshot = () => Boolean(localStorage.getItem("accessToken"))
const getServerSnapshot = () => false

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const authed = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  useEffect(() => {
    if (!authed) router.replace("/auth/login")
  }, [authed, router])

  if (!authed) return null

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-neutral-100">
        <AppSidebar />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col overflow-x-clip">
          {children}
        </div>
      </div>
    </SidebarProvider>
  )
}
