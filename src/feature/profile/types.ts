import { z } from "zod"

export interface ProfileRole {
  id: string
  name: string
  rolePermissions?: any[]
}

export interface Profile {
  id: string
  email: string
  fullName: string
  phone: string
  roleId: string
  role: ProfileRole
  dateOfBirth: string
  gender: "male" | "female"
  profileImage: string | null
  createdAt: string
  username?: string
  companyName?: string
  permissions?: string[]
  rootModules?: string[]
  active?: boolean
}

export const updateProfileSchema = z.object({
  fullName: z.string().min(1, { message: "Username is required" }),
})

export type UpdateProfileFormValues = z.infer<typeof updateProfileSchema>

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, { message: "Current password is required" }),
    newPassword: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>
