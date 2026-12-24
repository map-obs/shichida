import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import type { AxiosError } from "axios"
import {
  getAllAdmins,
  createAdmin,
  updateAdmin,
  deleteAdmin as deleteAdminService,
} from "../services/admin.service"
import type { Admin } from "../types"
import type { ApiResponse } from "@/api/types"

export const useGetAdmins = (queryString: string) => {
  return useQuery({
    queryKey: ["admins", queryString],
    queryFn: () => getAllAdmins(queryString),
  })
}

export const useCreateAdmin = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<Admin>,
    AxiosError<{ message: string; details?: string[] }>,
    FormData
  >({
    mutationFn: (data) => createAdmin(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] })
      toast.success("Admin created")
    },
    onError: (error) => {
      const data = error.response?.data
      toast.error(
        data?.details?.join("\n") || data?.message || "Failed to create admin"
      )
    },
  })
}

export const useUpdateAdmin = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<Admin>,
    AxiosError<{ message: string; details?: string[] }>,
    { id: string; data: FormData }
  >({
    mutationFn: ({ id, data }) => updateAdmin(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] })
      toast.success("Admin updated")
    },
    onError: (error) => {
      const data = error.response?.data
      toast.error(
        data?.details?.join("\n") || data?.message || "Failed to update admin"
      )
    },
  })
}

export const useDeleteAdmin = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<void>,
    AxiosError<{ message: string; details?: string[] }>,
    string
  >({
    mutationFn: (id) => deleteAdminService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admins"] })
      toast.success("Admin deleted")
    },
    onError: (error) => {
      const data = error.response?.data
      toast.error(
        data?.details?.join("\n") || data?.message || "Failed to delete admin"
      )
    },
  })
}
