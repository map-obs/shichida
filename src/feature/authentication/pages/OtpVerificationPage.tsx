"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { OtpVerificationForm } from "../components/OtpVerificationForm"

const OtpVerificationPage = () => {
  const router = useRouter()
  const [state, setState] = useState<{
    userId: string
    maskedEmail: string
  } | null>(null)

  useEffect(() => {
    const userId = sessionStorage.getItem("otpUserId") ?? ""
    const maskedEmail = sessionStorage.getItem("otpMaskedEmail") ?? ""
    if (!userId) {
      router.replace("/auth/login/forget-password")
      return
    }
    setState({ userId, maskedEmail })
  }, [router])

  if (!state) return null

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

        <OtpVerificationForm
          userId={state.userId}
          maskedEmail={state.maskedEmail}
        />
      </div>
    </div>
  )
}

export default OtpVerificationPage
