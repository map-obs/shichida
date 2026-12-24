import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import type { AxiosError } from "axios"
import {
  getTermAndCondition,
  updateTermAndCondition,
  getPrivacyPolicy,
  updatePrivacyPolicy,
  getSmtp,
  updateSmtp,
  type SmtpSettings,
} from "../services/settings.service"
import type { ApiResponse } from "@/api/types"

export const useGetTermAndCondition = () => {
  return useQuery({
    queryKey: ["term-and-condition"],
    queryFn: getTermAndCondition,
  })
}

export const useUpdateTermAndCondition = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<{ termAndCondition: string }>,
    AxiosError<{ message: string }>,
    { termAndCondition: string }
  >({
    mutationFn: (data) => updateTermAndCondition(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["term-and-condition"] })
      toast.success("Terms & Conditions updated")
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update Terms & Conditions"
      )
    },
  })
}

export const useGetPrivacyPolicy = () => {
  return useQuery({
    queryKey: ["privacy-policy"],
    queryFn: getPrivacyPolicy,
  })
}

export const useUpdatePrivacyPolicy = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<{ privacyPolicy: string }>,
    AxiosError<{ message: string }>,
    { privacyPolicy: string }
  >({
    mutationFn: (data) => updatePrivacyPolicy(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["privacy-policy"] })
      toast.success("Privacy Policy updated")
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update Privacy Policy"
      )
    },
  })
}

export const useGetSmtp = () => {
  return useQuery({
    queryKey: ["smtp"],
    queryFn: getSmtp,
  })
}

export const useUpdateSmtp = () => {
  const queryClient = useQueryClient()

  return useMutation<
    ApiResponse<SmtpSettings>,
    AxiosError<{ message: string }>,
    SmtpSettings
  >({
    mutationFn: (data) => updateSmtp(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["smtp"] })
      toast.success("SMTP settings updated")
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "Failed to update SMTP settings"
      )
    },
  })
}
