import { useQuery } from "@tanstack/react-query"
import { getAllAuditLogs } from "../services/audit-log.service"

export const useGetAuditLogs = (params?: Record<string, string | undefined>) => {
  return useQuery({
    queryKey: ["audit-logs", params],
    queryFn: () => getAllAuditLogs(params),
  })
}
