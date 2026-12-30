import { z } from "zod"

export type Role =
  | "CEO"
  | "CO"
  | "ADMIN"
  | "CENTER_MANAGER"
  | "SALE_MANAGER"
  | "SALE"
  | "RM"
  | "CS"
  | "HI"
  | "INSTRUCTOR"
  | "PARENT"

export type DataScope =
  | "ALL_BRANCHES"
  | "OWN_BRANCH"
  | "OWN_CLASSES"
  | "OWN_CHILDREN"

export interface StaffAccount {
  id: string
  email: string
  name: string
  nameMm: string | null
  shortCode: string | null
  nickname: string | null
  timetableColor: string | null
  active: boolean
  deactivatedAt: string | null
  role: Role
  title: string | null
  avatarKey: string
  branchId: string | null
  branch?: { id: string; name: string; short: string } | null
  createdAt: string
  /** A role assigned to this person directly; null = their job title's role. */
  permissionSetKey: string | null
  /** Branches covered besides the home branch. */
  extraBranchIds?: string[]
  /** A data scope set for this person directly; null = their job title's. */
  dataScopeOverride?: DataScope | null
  /** Instructor / HI profile: teaching start date, evaluating HI, star level 0–3. */
  joinDate?: string | null
  assignedHiId?: string | null
  starLevel?: number
}

export interface RoleOption {
  key: string
  label: string
}

export interface StaffAccountsData {
  users: StaffAccount[]
  branches: { id: string; name: string; short: string }[]
  permissionSets: RoleOption[]
}

export type UserInput = {
  name: string
  nameMm?: string
  email: string
  role: Role
  title?: string
  branchId: string | null
  nickname?: string
  shortCode?: string
  timetableColor?: string
  permissionSetKey?: string | null
  extraBranchIds?: string[]
  dataScopeOverride?: DataScope | null
  joinDate?: string | null
  assignedHiId?: string | null
  starLevel?: number
}

export const userFormSchema = z.object({
  name: z.string().trim().min(1, "Enter the staff member's full name."),
  nameMm: z.string(),
  email: z
    .string()
    .trim()
    .min(1, "Enter a valid email address — it's their login."),
  password: z.string(),
  role: z.string().min(1, "Choose a job title."),
  title: z.string(),
  branchId: z.string(),
  shortCode: z.string(),
  nickname: z.string(),
  timetableColor: z.string(),
  permissionSetKey: z.string(),
  dataScopeOverride: z.string(),
  extraBranchIds: z.array(z.string()),
  joinDate: z.string(),
  assignedHiId: z.string(),
  starLevel: z.string(),
})
export type UserFormValues = z.infer<typeof userFormSchema>
