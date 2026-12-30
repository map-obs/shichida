import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRightIcon, EyeIcon, EyeOffIcon, Loader2Icon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { loginSchema } from "../types"
import type { LoginFormValues } from "../types"
import { useLogin } from "../hooks/useLogin"
import Link from "next/link"

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false)
  const { mutate: login, isPending } = useLogin()

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = (values: LoginFormValues) => {
    login(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="m-0 gap-0">
              <FormLabel className="mb-2 inline-block text-[13px] font-semibold text-foreground">
                Email Address <span className="text-brand-coral">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                  className="min-h-12 rounded-xl border-border/80 bg-[#fcfaf8] px-3.5 py-2.5 text-[14px] shadow-none transition-colors hover:border-border focus-visible:border-brand-coral focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-coral/10"
                  {...field}
                  disabled={isPending}
                />
              </FormControl>
              <FormMessage className="mt-1.5" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="m-0 gap-0">
              <FormLabel className="mb-2 inline-block text-[13px] font-semibold text-foreground">
                Password <span className="text-brand-coral">*</span>
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="min-h-12 rounded-xl border-border/80 bg-[#fcfaf8] px-3.5 py-2.5 pr-11 text-[14px] shadow-none transition-colors hover:border-border focus-visible:border-brand-coral focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-brand-coral/10"
                    {...field}
                    disabled={isPending}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute top-1/2 right-2.5 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    disabled={isPending}
                  >
                    {showPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                  </button>
                </div>
              </FormControl>
              <FormMessage className="mt-1.5" />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Link
            href="/auth/login/forget-password"
            className="text-[13px] font-medium text-muted-foreground no-underline transition-colors hover:text-brand-coral"
          >
            Forgot password?
          </Link>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            className="mt-0.5 min-h-12 w-full justify-center rounded-xl px-5 text-[15px] font-semibold shadow-[0_6px_16px_rgba(234,88,12,0.22)] transition-all hover:-translate-y-px hover:shadow-[0_10px_22px_rgba(234,88,12,0.28)]"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2Icon className="size-4 animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign In
                <ArrowRightIcon className="size-4" />
              </>
            )}
          </Button>
        </div>
      </form>
    </Form>
  )
}
