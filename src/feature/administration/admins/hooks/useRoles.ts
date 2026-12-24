import { getAllRoles } from "@/feature/administration/roles/services/role.service"
import { useQuery } from "@tanstack/react-query"

export const useRoles = () => {
  return useQuery({
    queryKey: ["roles"],
    queryFn: () => getAllRoles(),
  })
}
