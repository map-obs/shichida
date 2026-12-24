import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  changePassword,
  getProfile,
  updateProfile,
} from "../services/profile.service"
import type { ApiResponse } from "@/api"
import type { Profile } from "../types"
import type { AxiosError } from "axios"
import { toast } from "sonner"

export const useProfile = () => {
  const { data, isLoading, ...rest } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    select: (response) => response.data,
  })

  return { data, isLoading, ...rest }
}

export const isAuthorized = (moduleCode: string, action: string) => {
  const { data, isLoading } = useProfile()
  if (isLoading) return true

  return data?.role?.rolePermissions?.some(
    (el: any) =>
      el.permission?.module?.code === moduleCode &&
      el.permission?.action === action.toUpperCase()
  )
}

export const useUpdateProfile = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<Profile>,
    AxiosError<{ message: string }>,
    { fullName: string }
  >({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] })
      toast.success("Profile Updated")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to update profile.")
    },
  })
}

export const useChangePassword = () => {
  return useMutation<
    ApiResponse<null>,
    AxiosError<{ message: string }>,
    { currentPassword: string; newPassword: string }
  >({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success("Password Changed")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to change password.")
    },
  })
}
