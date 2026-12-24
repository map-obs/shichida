import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { verifyForgotPasswordOtp } from "../services/auth.service"
import type { AxiosError } from "axios"

export const useOtpVerification = (userId: string) => {
  const router = useRouter()

  return useMutation({
    mutationFn: ({ code }: { code: string }) =>
      verifyForgotPasswordOtp(userId, code),
    onSuccess: (response) => {
      const accessToken = response.data?.accessToken
      toast.success("OTP Verified")
      sessionStorage.setItem("resetAccessToken", accessToken ?? "")
      router.push("/auth/login/reset-password")
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const errorMessage =
        error.response?.data?.message || "Invalid OTP. Please try again."
      toast.error(errorMessage)
    },
  })
}
