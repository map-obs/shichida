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
              <FormLabel className="mb-2 inline-block text-[13px] font-[650] text-foreground">
                Email Address <span className="text-brand-coral">*</span>
              </FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="name@company.com"
                  autoComplete="email"
                  className="min-h-[46px] rounded-[9px] bg-white px-[13px] py-[8.5px] shadow-[0_1px_2px_rgba(36,26,18,0.03)] focus-visible:border-brand-coral focus-visible:ring-[3px] focus-visible:ring-brand-coral/15"
                  {...field}
                  disabled={isPending}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="m-0 gap-0">
              <FormLabel className="mb-2 inline-block text-[13px] font-[650] text-foreground">
                Password <span className="text-brand-coral">*</span>
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••"
                    autoComplete="current-password"
                    className="min-h-[46px] rounded-[9px] bg-white px-[13px] py-[8.5px] pr-[62px] shadow-[0_1px_2px_rgba(36,26,18,0.03)] focus-visible:border-brand-coral focus-visible:ring-[3px] focus-visible:ring-brand-coral/15"
                    {...field}
                    disabled={isPending}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer border-0 bg-transparent p-[5px] text-[11.5px] font-[650] text-muted-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    disabled={isPending}
                  >
                    {showPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
                  </button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end">
          <Link
            href="/auth/login/forget-password"
            className="text-[13px] text-muted-foreground no-underline hover:text-foreground"
          >
            Forgot password?
          </Link>
        </div>

        <div className="flex justify-end">
          <Button
            type="submit"
            className="mt-0.5 min-h-12 w-full justify-center rounded-[9px] px-4.5 font-bold"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2Icon className="size-4 animate-spin" />
                Logging in...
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
