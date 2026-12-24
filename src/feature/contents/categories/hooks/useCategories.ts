import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import type { AxiosError } from "axios"
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory as deleteCategoryService,
} from "../services/category.service"
import type { Category } from "../types"
import type { ApiResponse } from "@/api/types"

export const useGetCategories = (
  params?: Record<string, string | undefined>
) => {
  return useQuery({
    queryKey: ["categories", params],
    queryFn: () => getAllCategories(params),
  })
}

export const useCreateCategory = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<Category>,
    AxiosError<{ message: string }>,
    { name: string }
  >({
    mutationFn: (data) => createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] })
      toast.success("Category created")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to create category")
    },
  })
}

export const useUpdateCategory = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<Category>,
    AxiosError<{ message: string }>,
    { id: string; data: { name: string } }
  >({
    mutationFn: ({ id, data }) => updateCategory(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] })
      toast.success("Category updated")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to update category")
    },
  })
}

export const useDeleteCategory = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<void>,
    AxiosError<{ message: string }>,
    string
  >({
    mutationFn: (id) => deleteCategoryService(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] })
      toast.success("Category deleted")
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to delete category")
    },
  })
}
