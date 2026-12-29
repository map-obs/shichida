import type { ReactNode } from "react"
import type { UseQueryResult } from "@tanstack/react-query"
import type { AxiosError } from "axios"
import { ShieldAlert, SearchX, TriangleAlert } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"

function errorMessage(error: unknown, fallback = "Something went wrong.") {
  const data = (error as AxiosError<{ message?: string; details?: unknown }>)?.response?.data
  if (Array.isArray(data?.details) && data.details.length > 0) {
    return data.details.map(String).join(" ")
  }
  return (data?.message as string) || fallback
}

/** Renders a query's loading / error states and hands the data to `children` once loaded. */
export function QueryState<T>({
  query,
  children,
  loading,
}: {
  query: UseQueryResult<T>
  children: (data: T) => ReactNode
  loading?: ReactNode
}) {
  if (query.isPending) {
    return (
      <>
        {loading ?? (
          <div className="space-y-3">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        )}
      </>
    )
  }
  if (query.isError) {
    const status = (query.error as AxiosError)?.response?.status
    if (status === 403) {
      return (
        <ErrorBlock icon={ShieldAlert} title="You don't have access to this page">
          Ask head office if you need this permission.
        </ErrorBlock>
      )
    }
    if (status === 404) {
      return (
        <ErrorBlock icon={SearchX} title="Not found">
          It may have been removed, or the link is wrong.
        </ErrorBlock>
      )
    }
    return (
      <ErrorBlock icon={TriangleAlert} title="Could not load this page">
        {errorMessage(query.error)}
        <div className="mt-3">
          <Button size="sm" variant="outline" onClick={() => query.refetch()}>
            Try again
          </Button>
        </div>
      </ErrorBlock>
    )
  }
  return <>{children(query.data as T)}</>
}

function ErrorBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType
  title: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-16 text-center">
      <Icon className="mb-3 size-8 text-muted-foreground" />
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-1 text-sm text-muted-foreground">{children}</div>
    </div>
  )
}
