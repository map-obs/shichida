import type { BranchesData } from "./types"
import { BRANCH_DEFAULTS, DEFAULT_DAYS, ROOM_COLOURS } from "@/lib/branch-schedule"

// -- Branches & rooms (mock) --------------------------------------------------

const room = (branchId: string, i: number, nameIdx: number, active = true) => ({
  id: `${branchId}-room-${i}`,
  branchId,
  name: ROOM_COLOURS[nameIdx % ROOM_COLOURS.length].name,
  colour: ROOM_COLOURS[nameIdx % ROOM_COLOURS.length].colour,
  sortOrder: i,
  active,
})

export const MOCK_BRANCHES: BranchesData = {
  globalDays: DEFAULT_DAYS,
  branches: [
    {
      id: "branch-ygn",
      name: "Yangon",
      short: "YGN",
      address: "No. 12, Inya Road, Yangon",
      phone: "09-421555010",
      teaching: true,
      operatingDays: BRANCH_DEFAULTS.YGN.days,
      timeSlots: BRANCH_DEFAULTS.YGN.slots,
      breakMinutes: 40,
      active: true,
      rooms: [room("branch-ygn", 0, 0), room("branch-ygn", 1, 1), room("branch-ygn", 2, 2), room("branch-ygn", 3, 3), room("branch-ygn", 4, 4, false)],
      _count: { users: 14, classes: 22 },
    },
    {
      id: "branch-mdy",
      name: "Mandalay",
      short: "MDY",
      address: "No. 8, 84th Street, Mandalay",
      phone: "09-421555011",
      teaching: true,
      operatingDays: BRANCH_DEFAULTS.MDY.days,
      timeSlots: BRANCH_DEFAULTS.MDY.slots,
      breakMinutes: 40,
      active: true,
      rooms: [room("branch-mdy", 0, 0), room("branch-mdy", 1, 2), room("branch-mdy", 2, 4)],
      _count: { users: 9, classes: 14 },
    },
    {
      id: "branch-npt",
      name: "Naypyidaw",
      short: "NPT",
      address: null,
      phone: null,
      teaching: true,
      operatingDays: BRANCH_DEFAULTS.NPT.days,
      timeSlots: BRANCH_DEFAULTS.NPT.slots,
      breakMinutes: 40,
      active: true,
      rooms: [room("branch-npt", 0, 2), room("branch-npt", 1, 5)],
      _count: { users: 5, classes: 8 },
    },
    {
      id: "branch-hq",
      name: "Head Office",
      short: "HQ",
      address: "No. 1, Nay Pyi Taw",
      phone: "09-421555000",
      teaching: false,
      operatingDays: [],
      timeSlots: [],
      breakMinutes: 0,
      active: true,
      rooms: [],
      _count: { users: 4, classes: 0 },
    },
  ],
}
