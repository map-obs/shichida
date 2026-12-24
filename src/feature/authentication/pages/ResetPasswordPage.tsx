"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ResetPasswordForm } from "../components/ResetPasswordForm"

const ResetPasswordPage = () => {
  const router = useRouter()
  const [accessToken, setAccessToken] = useState<string | null>(null)

  useEffect(() => {
    const token = sessionStorage.getItem("resetAccessToken")
    if (!token) {
      router.replace("/auth/login/forget-password")
      return
    }
    setAccessToken(token)
  }, [router])

  if (!accessToken) return null

  return (
    <div className="flex flex-col">
      <Button
        variant="secondary"
        className="w-fit gap-2 rounded-full px-5"
        onClick={() => router.back()}
      >
        <ArrowLeftIcon className="size-4" />
        Back
      </Button>
      <div className="mx-auto mt-12 w-full max-w-lg">
        <div className="mb-8 space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">
            OTP Verification
          </h1>
        </div>

        <ResetPasswordForm accessToken={accessToken} />
      </div>
    </div>
  )
}

export default ResetPasswordPage
