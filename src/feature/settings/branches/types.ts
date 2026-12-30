import { z } from "zod"

export interface Room {
  id: string
  branchId: string
  name: string
  colour: string
  sortOrder: number
  active: boolean
}

export interface Branch {
  id: string
  name: string
  short: string
  address: string | null
  phone: string | null
  teaching: boolean
  operatingDays: number[]
  timeSlots: { start: string; end: string }[]
  breakMinutes: number
  active: boolean
  rooms: Room[]
  _count: { classes: number; users: number }
}

export interface BranchesData {
  branches: Branch[]
  globalDays: number[]
}

export type BranchInput = {
  name: string
  short: string
  address?: string
  phone?: string
  teaching: boolean
  operatingDays: number[]
  timeSlots: { start: string; end: string }[]
  breakMinutes: number
}

export const branchFormSchema = z.object({
  name: z.string(),
  short: z.string(),
  address: z.string(),
  phone: z.string(),
  teaching: z.boolean(),
  operatingDays: z.array(z.number()),
  timeSlots: z.array(z.object({ start: z.string(), end: z.string() })),
  breakMinutes: z.number(),
})
export type BranchFormValues = z.infer<typeof branchFormSchema>

export type RoomInput = { id?: string; name: string; colour: string; active: boolean }
