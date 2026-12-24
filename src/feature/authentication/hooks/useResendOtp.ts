import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { sendForgotPasswordOtp } from "../services/auth.service"
import type { AxiosError } from "axios"

export const useResendOtp = () => {
  return useMutation({
    mutationFn: () => {
      const email = localStorage.getItem("otpEmail")
      if (!email) throw new Error("Email not found. Please go back and try again.")
      return sendForgotPasswordOtp(email)
    },
    onSuccess: () => {
      toast.success("OTP Resent")
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const errorMessage =
        error.response?.data?.message || "Failed to resend OTP. Please try again."
      toast.error(errorMessage)
    },
  })
}
