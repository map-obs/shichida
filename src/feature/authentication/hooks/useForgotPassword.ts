import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { sendForgotPasswordOtp } from "../services/auth.service"
import type { ForgotPasswordFormValues } from "../types"
import type { AxiosError } from "axios"

export const useForgotPassword = () => {
  const router = useRouter()

  return useMutation({
    mutationFn: ({ email }: ForgotPasswordFormValues) =>
      sendForgotPasswordOtp(email),
    onSuccess: (response, variables) => {
      const userId = response.data?.userId
      const email = variables.email
      const atIndex = email.indexOf("@")
      const maskedEmail = atIndex > 0 ? "*****" + email.slice(atIndex) : email

      localStorage.setItem("otpEmail", email)
      sessionStorage.setItem("otpUserId", userId ?? "")
      sessionStorage.setItem("otpMaskedEmail", maskedEmail)

      toast.success("OTP Sent")
      router.push("/auth/login/otp-verification")
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const errorMessage =
        error.response?.data?.message || "Failed to send OTP. Please try again."
      toast.error(errorMessage)
    },
  })
}
