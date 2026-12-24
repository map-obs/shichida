import { apiClient } from "@/api/client"
import type { ApiResponse } from "@/api/types"
import type { Profile } from "../types"

export const getProfile = async (): Promise<ApiResponse<Profile>> => {
  const response = await apiClient.get<ApiResponse<Profile> | Profile>("/auth/me")
  const payload = response.data as Record<string, any>
  const me = (payload.data ?? payload) as Record<string, any>

  // /auth/me returns { user, roles, profileImage, ... }, not the profile shape
  // used by the account components.
  if (me.user) {
    const user = me.user
    const role = me.roles?.[0]

    return {
      data: {
        id: user.id,
        email: user.email,
        fullName: user.fullName ?? user.username ?? "User",
        username: user.username ?? "",
        phone: user.phone ?? "",
        roleId: role?.code ?? "",
        role: {
          id: role?.code ?? "",
          name: role?.name ?? "",
        },
        dateOfBirth: "",
        gender: "male",
        profileImage: me.profileImage ?? null,
        createdAt: user.lastLoginAt ?? "",
        companyName: user.companyName ?? me.company?.name ?? "",
        permissions: me.permissions ?? [],
        rootModules: me.rootModules ?? [],
        active: !user.isBanned,
      },
    }
  }

  // Keep compatibility with the older { data: profile } response shape.
  return { data: (payload.data ?? payload) as Profile }
}

export const updateProfile = async (data: {
  fullName: string
}): Promise<ApiResponse<Profile>> => {
  const response = await apiClient.patch<ApiResponse<Profile>>("/auth/me", data)
  return response.data
}

export const changePassword = async (data: {
  currentPassword: string
  newPassword: string
}): Promise<ApiResponse<null>> => {
  const response = await apiClient.patch<ApiResponse<null>>(
    "/auth/change-password",
    data
  )
  return response.data
}
