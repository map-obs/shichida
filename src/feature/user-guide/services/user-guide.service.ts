import { apiClient } from "@/api/client"

/** `GET /admin/me/guide` - the signed-in person's own module access (live). */
export interface UserGuideAccess {
  myPermissionSet: string
  myDataScope: string
  /** module -> "VCEA" letters, only modules with some access. */
  myAccess: Record<string, string>
}

export const getUserGuideAccess = async (): Promise<UserGuideAccess> => {
  const res = await apiClient.get("/admin/me/guide")
  return res.data?.data ?? res.data
}
