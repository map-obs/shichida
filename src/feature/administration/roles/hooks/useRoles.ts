import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import type { AxiosError } from "axios"
import {
  getAllRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole,
  getPermissions,
} from "../services/role.service"

const roleService = {
  getAll: getAllRoles,
  getById: getRoleById,
  create: createRole,
  update: updateRole,
  delete: deleteRole,
  getPermissions,
}
import type { Role } from "../types"
import type { ApiResponse } from "@/api/types"

export const useGetRoles = (params?: Record<string, string | undefined>) => {
  return useQuery({
    queryKey: ["roles", params],
    queryFn: () => roleService.getAll(params),
  })
}

export const useGetRoleById = (id: string | undefined) => {
  return useQuery({
    queryKey: ["roles", id],
    queryFn: () => roleService.getById(id!),
    enabled: !!id,
  })
}

export const useGetPermissions = () => {
  return useQuery({
    queryKey: ["permissions"],
    queryFn: () => roleService.getPermissions(),
  })
}

export const useCreateRole = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<Role>,
    AxiosError<{ message: string }>,
    Partial<Role>
  >({
    mutationFn: (data) => roleService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      toast.success("Role created")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to create role")
    },
  })
}

export const useUpdateRole = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<Role>,
    AxiosError<{ message: string }>,
    { id: string; data: Partial<Role> }
  >({
    mutationFn: ({ id, data }) => roleService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      toast.success("Role updated")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to update role")
    },
  })
}

export const useDeleteRole = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<void>,
    AxiosError<{ message: string }>,
    string
  >({
    mutationFn: (id) => roleService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] })
      toast.success("Role deleted")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete role")
    },
  })
}
