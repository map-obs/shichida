export interface AdminLog {
  id: number
  userId: string | null
  adminId: string | null
  action: string
  description: string
  resourceType: string | null
  resourceId: string | null
  ipAddress: string | null
  userAgent: string | null
  device: string | null
  browser: string | null
  os: string | null
  location: string | null
  isActivityLog: boolean
  metadata: Record<string, unknown> | null
  createdAt: string
  user: {
    profileImageUrl: string | null
  }
  admin: {
    id: string
    fullName: string
    email: string
    profileImageUrl: string | null
    roleId: string
    isBanned: boolean
    twoFactorEnabled: boolean
    createdAt: string
    updatedAt: string
    deletedAt: string | null
    lastLoginAt: string | null
  } | null
}

// -- Client-style user activity log -------------------------------------------

export type UserActivityAction = "LOGIN" | "LOGIN_FAILED" | "LOGOUT"

export interface UserActivityLogRow {
  id: string
  at: string
  action: UserActivityAction
  email: string
  userId: string | null
  userName: string | null
  role: string | null
  ip: string | null
  device: string | null
  reason: string | null
}

export interface UserActivityLogPage {
  rows: UserActivityLogRow[]
  total: number
  page: number
  pageSize: number
  counts: Record<UserActivityAction, number>
}
