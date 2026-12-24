import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ChevronUp } from "lucide-react"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import { navItems, type NavItem } from "./nav-items"
import { useState, useMemo } from "react"

function isSectionActive(item: NavItem, pathname: string) {
  return item.path
    ? pathname === item.path
    : (item.children?.some((child) => pathname.startsWith(child.path)) ?? false)
}

export function SidebarNav({ search = "" }: { search?: string }) {
  const pathname = usePathname()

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
            const isOpen = search.trim()
              ? true
              : openSections.includes(item.label)

            if (item.children) {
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
                                pathname === child.path &&
                                  "!bg-primary font-semibold !text-primary-foreground"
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
                  className={cn(
                    "py-5",
                    active &&
                      "!bg-primary font-semibold !text-primary-foreground hover:!bg-primary/90"
                  )}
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
