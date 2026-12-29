import { apiClient } from "@/api/client"
import type { AdminPage, SaveTierInput } from "../types"

export const getAdminPage = async (): Promise<AdminPage> => {
  const res = await apiClient.get("/admin/settings")
  return res.data?.data ?? res.data
}

export const updateSetting = async (key: string, value: string, pending: boolean) => {
  const res = await apiClient.patch(`/admin/settings/${encodeURIComponent(key)}`, {
    value,
    pending,
  })
  return res.data?.data ?? res.data
}

/** Royal Club tiers are edited through the royal endpoint the old updateTier maps to. */
export const updateTier = async (name: string, input: SaveTierInput) => {
  const res = await apiClient.patch(`/admin/royal/tiers/${encodeURIComponent(name)}`, input)
  return res.data?.data ?? res.data
}
