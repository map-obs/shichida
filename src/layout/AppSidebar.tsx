import { Search, PanelLeft, PanelLeftClose } from "lucide-react"
import { useState } from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar"
import { SidebarNav } from "./sidebar/SidebarNav"
import { SidebarUserFooter } from "./sidebar/SidebarUserFooter"
import { BranchSelect } from "./BranchSelect"
import { cn } from "@/lib/utils"

export function AppSidebar() {
  const { toggleSidebar, state } = useSidebar()
  const isCollapsed = state === "collapsed"
  const [search, setSearch] = useState("")

  return (
    <Sidebar collapsible="icon" className="border-r border-border bg-white">
      {/* ── Header ── */}
      <SidebarHeader className="shrink-0 pt-4 pb-0">
        <div
          className={cn(
            "flex items-center",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          {!isCollapsed && (
            <div className="flex items-center gap-2 overflow-hidden">
              <img
                src="/icon-192.png"
                alt="Logo"
                className="h-8 w-8 shrink-0"
              />
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-base leading-tight font-bold text-foreground">
                  Shichida Myanmar
                </span>
                <span className="truncate text-[11px] leading-tight text-muted-foreground">
                  School Management System
                </span>
              </div>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className="shrink-0 cursor-pointer rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            {isCollapsed ? (
              <PanelLeft className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        {!isCollapsed && <BranchSelect />}

        {!isCollapsed && (
          <div className="relative mt-2">
            <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Filter menu ..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-md bg-muted py-2 pr-3 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            />
          </div>
        )}
      </SidebarHeader>

      {/* ── Nav ── */}
      <SidebarContent className="min-h-0 flex-1 overflow-y-auto">
        <SidebarNav search={search} />
      </SidebarContent>

      {/* ── Footer ── */}
      <SidebarUserFooter />
    </Sidebar>
  )
}
