import { z } from "zod"
import type { DataScope, Role } from "@/feature/settings/staff-accounts/types"

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [k: string]: JsonValue }

// -- Administration (GET /admin/settings) -----------------------------------

export interface Setting {
  key: string
  value: JsonValue
  label: string
  pending: boolean
  help: string | null
}

export interface Tier {
  name: string
  min: number
  discount: string
  benefits: JsonValue
  pending: boolean
  discountPct: number
  minReferrals: number
  minSocialPosts: number
  months: number
}

export interface AdminPage {
  settings: Setting[]
  tiers: Tier[]
}

export interface SaveTierInput {
  min: number
  months: number
  minReferrals: number
  minSocialPosts: number
  discountPct: number
  discount: string
  benefits: string[]
  pending: boolean
}

export const tierFormSchema = z.object({
  min: z.number(),
  months: z.number().min(0),
  minReferrals: z.number().min(0),
  minSocialPosts: z.number().min(0),
  discountPct: z.number().min(0).max(100),
  discount: z.string(),
  benefits: z.string(),
  pending: z.boolean(),
})
export type TierFormValues = z.infer<typeof tierFormSchema>

export const settingFormSchema = z.object({
  value: z.string(),
  pending: z.boolean(),
})
export type SettingFormValues = z.infer<typeof settingFormSchema>

export interface PermissionFlags {
  view: boolean
  create: boolean
  edit: boolean
  approve: boolean
}

// -- Roles & permissions (GET /admin/access) ----------------------------------

export type PermissionSet = string

export const PERMISSION_SETS: PermissionSet[] = [
  "EXECUTIVE",
  "ADMINISTRATION",
  "BRANCH_MANAGEMENT",
  "SALES_MANAGEMENT",
  "SALES",
  "RELATIONSHIP_SALES",
  "OPERATIONS",
  "TEACHING_APPROVAL",
  "TEACHING",
  "PARENT_PORTAL",
]

export const DATA_SCOPES: DataScope[] = [
  "ALL_BRANCHES",
  "OWN_BRANCH",
  "OWN_CLASSES",
  "OWN_CHILDREN",
]

export interface JobTitleMapping {
  jobTitle: Role
  permissionSet: PermissionSet
  dataScope: DataScope
}

export interface Permission {
  id: string
  permissionSet: PermissionSet
  module: string
  view: boolean
  create: boolean
  edit: boolean
  approve: boolean
}

/** One role (permission set) in Roles & permissions. */
export interface PermissionSetView {
  key: string
  label: string
  description: string | null
  builtIn: boolean
  jobTitles: string[]
  staffCount: number
  /** Active staff who effectively have this role. */
  activeStaff: number
  /** Branch short names those staff work in. */
  branches: string[]
}

export interface AccessPageData {
  mappings: JobTitleMapping[]
  permissions: Permission[]
  permissionSets: PermissionSet[]
  permissionSetDefs: PermissionSetView[]
  modules: string[]
  jobTitleLabels: Record<string, string>
  /** Built-in roles as shipped: "vcea" letters per area — for Reset to default. */
  defaults: Record<string, Record<string, string>>
  defaultScopes: Record<string, string>
  /** Role-level scope overrides saved from the editor (mock; the API derives scope from mappings). */
  roleScopes?: Record<string, DataScope>
}

export interface SaveRoleInput {
  key: string
  label: string
  permissions: (PermissionFlags & { module: string })[]
  dataScope?: DataScope
}

export interface CreateRoleInput {
  label: string
  description?: string
  copyFrom?: string
}

export interface UpdateRoleInput {
  key: string
  label: string
  description?: string
}

export interface DeleteRoleInput {
  key: string
  label: string
}

export interface UpdateJobTitleMappingInput {
  jobTitle: Role
  permissionSet: PermissionSet
  dataScope: DataScope
}
