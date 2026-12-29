import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { UseMutationOptions } from "@tanstack/react-query"
import { toast } from "sonner"

type Ctx = { qc: ReturnType<typeof useQueryClient> }

/** Small helper wrapping useMutation with common toast behavior. */
export function useApiMutation<TData = unknown, TVariables = void, TError = unknown>(
  opts: {
    mutationFn: (vars: TVariables) => Promise<TData>
    successMessage?: string | ((data: TData, vars: TVariables) => string)
    errorMessage?: string
    invalidate?: (ctx: Ctx & { data: TData; vars: TVariables }) => void
  } & Omit<UseMutationOptions<TData, TError, TVariables>, "mutationFn">
) {
  const qc = useQueryClient()
  const { mutationFn, successMessage, errorMessage, invalidate, ...rest } = opts
  return useMutation<TData, TError, TVariables>({
    mutationFn,
    onSuccess: (data, vars, ctx) => {
      if (successMessage) {
        const msg = typeof successMessage === "function" ? successMessage(data, vars) : successMessage
        toast.success(msg)
      }
      invalidate?.({ qc, data, vars })
      ;(rest as any).onSuccess?.(data, vars, ctx)
    },
    onError: (err: any, vars, ctx) => {
      const msg = errorMessage || err?.response?.data?.message || "Something went wrong."
      toast.error(msg)
      ;(rest as any).onError?.(err, vars, ctx)
    },
    ...rest,
  })
}
