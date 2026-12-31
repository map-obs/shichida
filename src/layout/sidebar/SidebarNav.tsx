import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useMemo } from "react"
import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react"
import { Popover as PopoverPrimitive } from "radix-ui"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import { navItems, type NavItem } from "./nav-items"

const ACTIVE_CLS =
  "!bg-primary font-semibold !text-gray-900 !shadow-[0_6px_16px_rgba(249,166,25,0.25)] hover:!shadow-[0_10px_22px_rgba(249,166,25,0.32)]"

function isSectionActive(item: NavItem, pathname: string) {
  return item.path
    ? pathname === item.path
    : (item.children?.some((child) => pathname.startsWith(child.path)) ?? false)
}

export function SidebarNav({ search = "" }: { search?: string }) {
  const pathname = usePathname()
  const { state } = useSidebar()
  const collapsed = state === "collapsed"

  const [openSections, setOpenSections] = useState<string[]>(() =>
    navItems
      .filter((item) =>
        item.children?.some((child) => pathname.startsWith(child.path))
      )
      .map((item) => item.label)
  )

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return navItems
    return navItems
      .map((item) => {
        if (item.label.toLowerCase().includes(q)) return item
        if (item.children) {
          const matchedChildren = item.children.filter((c) =>
            c.label.toLowerCase().includes(q)
          )
          if (matchedChildren.length > 0)
            return { ...item, children: matchedChildren }
        }
        return null
      })
      .filter(Boolean) as NavItem[]
  }, [search])

  const toggleSection = (label: string) => {
    setOpenSections((prev) => (prev.includes(label) ? [] : [label]))
  }

  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu className="mt-2 space-y-1">
          {filteredItems.map((item) => {
            const Icon = item.icon
            const active = isSectionActive(item, pathname)

            if (item.children && collapsed) {
              return (
                <SidebarMenuItem key={item.label}>
                  <Popover>
                    <PopoverTrigger asChild>
                      <SidebarMenuButton
                        tooltip={item.label}
                        className={cn("py-5", active && ACTIVE_CLS)}
                      >
                        <Icon />
                        <span>{item.label}</span>
                        <ChevronRight className="ml-auto h-4 w-4" />
                      </SidebarMenuButton>
                    </PopoverTrigger>
                    <PopoverContent
                      side="right"
                      align="start"
                      sideOffset={8}
                      className="w-52 gap-0 p-1.5"
                    >
                      <div className="px-3 pt-1.5 pb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                        {item.label}
                      </div>
                      <div className="mx-1 mb-1 border-t border-border" />
                      {item.children.map((child) => {
                        const childActive = pathname === child.path
                        return (
                          <PopoverPrimitive.Close key={child.path} asChild>
                            <Link
                              href={child.path}
                              className={cn(
                                "flex items-center rounded-md px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted",
                                childActive && ACTIVE_CLS
                              )}
                            >
                              <span className="truncate">{child.label}</span>
                            </Link>
                          </PopoverPrimitive.Close>
                        )
                      })}
                    </PopoverContent>
                  </Popover>
                </SidebarMenuItem>
              )
            }

            if (item.children) {
              const isOpen = search.trim()
                ? true
                : openSections.includes(item.label)
              return (
                <SidebarMenuItem key={item.label}>
                  <Collapsible
                    open={isOpen}
                    onOpenChange={() => toggleSection(item.label)}
                  >
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton
                        tooltip={item.label}
                        className={cn(
                          "py-5",
                          isOpen &&
                            "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                        )}
                      >
                        <Icon />
                        <span>{item.label}</span>
                        {isOpen ? (
                          <ChevronUp className="ml-auto h-4 w-4" />
                        ) : (
                          <ChevronDown className="ml-auto h-4 w-4" />
                        )}
                      </SidebarMenuButton>
                    </CollapsibleTrigger>

                    <CollapsibleContent className="!mx-0">
                      <SidebarMenuSub className="!mx-0 mt-1 space-y-0.5">
                        {item.children.map((child) => (
                          <SidebarMenuSubItem key={child.path}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === child.path}
                              className={cn(
                                "py-4",
                                pathname === child.path && ACTIVE_CLS
                              )}
                            >
                              <Link
                                className="flex w-full items-center"
                                href={child.path}
                              >
                                <span className="truncate">{child.label}</span>
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                </SidebarMenuItem>
              )
            }

            return (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton
                  asChild
                  isActive={active}
                  tooltip={item.label}
                  className={cn("py-5", active && ACTIVE_CLS)}
                >
                  <Link href={item.path!} className="block w-full">
                    <Icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
