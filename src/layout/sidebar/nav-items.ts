import { BookOpenText, GraduationCap, LayoutDashboard, UserCog, Users, Settings } from "lucide-react"

export type NavChild = { label: string; path: string }
export type NavItem = {
  label: string
  icon: React.ElementType
  path?: string
  children?: NavChild[]
}

export const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  {
    label: "Students & parents",
    icon: GraduationCap,
    children: [
      { label: "Students", path: "/students" },
      { label: "Parents", path: "/parents" },
    ],
  },
  {
    label: "Teachers",
    icon: UserCog,
    children: [
      { label: "Instructors", path: "/teachers" },
    ],
  },
  { label: "Rules & regulations", icon: BookOpenText, path: "/rules" },
  {
    label: "Administration",
    icon: Users,
    children: [
      { label: "Admins", path: "/administration/admins" },
      { label: "Roles", path: "/administration/roles" },
      { label: "User Logs", path: "/administration/admin-logs" },
      { label: "Audit Logs", path: "/administration/audit-logs" },
    ],
  },
  {
    label: "Settings",
    icon: Settings,
    children: [
      { label: "Business rules", path: "/settings/business-rules" },
      { label: "Branches & rooms", path: "/settings/branches" },
      { label: "Staff accounts", path: "/settings/staff-accounts" },
      { label: "Terms & Conditions", path: "/settings/terms" },
      { label: "Privacy Policy", path: "/settings/privacy" },
    ],
  },
]
