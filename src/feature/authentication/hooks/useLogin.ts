import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { login } from "../services/auth.service"
import type { LoginFormValues, LoginResponse } from "../types"
import type { ApiResponse } from "@/api/types"
import type { AxiosError } from "axios"

export const useLogin = () => {
  const router = useRouter()

  return useMutation<
    ApiResponse<LoginResponse>,
    AxiosError<{ message: string }>,
    LoginFormValues
  >({
    mutationFn: login,
    onSuccess: (response) => {
      // Save tokens
      if (response.data?.accessToken) {
        localStorage.setItem("accessToken", response.data.accessToken)
      }
      if (response.data?.refreshToken) {
        localStorage.setItem("refreshToken", response.data.refreshToken)
      }

      toast.success("Login Successful")
      router.push("/")
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message ||
        "Invalid credentials. Please try again."
      toast.error(errorMessage)
    },
  })
}
