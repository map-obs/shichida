import { useQuery } from "@tanstack/react-query"
import { getAllAdminLogs } from "../services/admin-log.service"

export const useGetAdminLogs = (params?: Record<string, string | undefined>) => {
  return useQuery({
    queryKey: ["admin-logs", params],
    queryFn: () => getAllAdminLogs(params),
  })
}
