import { useQuery } from "@tanstack/react-query"
import { toast } from "sonner"
import { useApiMutation } from "@/hooks/use-api-mutation"
import { getAdminPage, updateSetting, updateTier } from "../services/admin.service"
import type { SaveTierInput } from "../types"

export const useAdminPage = () =>
  useQuery({ queryKey: ["admin", "settings"], queryFn: getAdminPage })

export const useUpdateSetting = (onSuccess?: () => void) =>
  useApiMutation<void, { key: string; label: string; value: string; pending: boolean }>({
    mutationFn: (v) => updateSetting(v.key, v.value, v.pending),
    successMessage: (_d, v) => `${v.label} updated.`,
    invalidate: ({ qc }) => qc.invalidateQueries({ queryKey: ["admin", "settings"] }),
    onSuccess,
  })

export const useUpdateTier = (onSuccess?: () => void) =>
  useApiMutation<void, { name: string; input: SaveTierInput }>({
    mutationFn: (v) => updateTier(v.name, v.input),
    successMessage: (_d, v) => `${v.name} tier updated.`,
    invalidate: ({ qc }) => qc.invalidateQueries({ queryKey: ["admin", "settings"] }),
    onSuccess,
  })
