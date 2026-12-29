import { z } from "zod"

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
