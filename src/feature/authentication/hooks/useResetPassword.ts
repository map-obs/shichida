import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { resetPassword } from "../services/auth.service"
import type { AxiosError } from "axios"

export const useResetPassword = (accessToken: string) => {
  const router = useRouter()

  return useMutation({
    mutationFn: ({ newPassword }: { newPassword: string }) =>
      resetPassword(accessToken, newPassword),
    onSuccess: () => {
      toast.success("Password Reset")
      router.push("/auth/login")
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const errorMessage =
        error.response?.data?.message ||
        "Failed to reset password. Please try again."
      toast.error(errorMessage)
    },
  })
}
