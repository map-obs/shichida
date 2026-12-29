import { useMemo } from "react"
import { useProfile } from "@/feature/profile/hooks/useProfile"
import { ROLE_OF_JOB_TITLE } from "../content"

// SH doesn't expose a v2-style role code/scope on Profile. We show the role name
// and map by uppercased name as a best-effort; access rows fall back gracefully.
export function useGuideMe() {
  const { data } = useProfile()
  const role = data?.role
  const roleName = role?.name ?? ""
  const roleCodeGuess = roleName.toUpperCase().replace(/[\s-]+/g, "_")
  const roleId = ROLE_OF_JOB_TITLE[roleCodeGuess]
  return useMemo(
    () => ({
      name: data?.fullName ?? "",
      role: roleName,
      roleId,
      // not available in SH profile shape; UserGuidePage handles missing values
      permissionSet: undefined as string | undefined,
      dataScope: undefined as string | undefined,
    }),
    [data?.fullName, roleName, roleId]
  )
}
