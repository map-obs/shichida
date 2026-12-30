export type MockParent = {
  id: string
  name: string
  phone: string
  children: string[]
  branchName: string
  viber: boolean
  royalTier: string | null
  joinedAt: string
  vip: boolean
  childActive: boolean
}

export const MOCK_PARENTS: MockParent[] = [
  { id: "parent-001", name: "Su Su Win", phone: "09 421 555 001", children: ["May Thiri Aung"], branchName: "Yangon", viber: true, royalTier: "GOLD", joinedAt: "2024-05-12", vip: true, childActive: true },
  { id: "parent-002", name: "Mya Mya", phone: "09 421 555 002", children: ["Htet Htet Lin"], branchName: "Yangon", viber: true, royalTier: "SILVER", joinedAt: "2024-07-02", vip: false, childActive: true },
  { id: "parent-003", name: "Nwe Nwe", phone: "09 421 555 003", children: ["Thant Zin Oo"], branchName: "Mandalay", viber: false, royalTier: null, joinedAt: "2023-12-11", vip: false, childActive: true },
  { id: "parent-004", name: "Khin Lay", phone: "09 421 555 004", children: ["Ei Mon Khine"], branchName: "Yangon", viber: true, royalTier: "BRONZE", joinedAt: "2025-01-21", vip: true, childActive: true },
  { id: "parent-005", name: "Hla Hla", phone: "09 421 555 005", children: ["Pyae Phyo Aung"], branchName: "Mandalay", viber: false, royalTier: null, joinedAt: "2022-09-03", vip: false, childActive: true },
  { id: "parent-006", name: "Thida", phone: "09 421 555 006", children: ["Thazin Nwe"], branchName: "Yangon", viber: true, royalTier: "SILVER", joinedAt: "2025-05-06", vip: false, childActive: false },
  { id: "parent-007", name: "Kyu Kyu", phone: "09 421 555 007", children: ["Myo Min Htet"], branchName: "Yangon", viber: false, royalTier: "BRONZE", joinedAt: "2023-03-18", vip: false, childActive: false },
  { id: "parent-008", name: "Moe Moe", phone: "09 421 555 008", children: ["Su Myat Noe"], branchName: "Mandalay", viber: true, royalTier: "GOLD", joinedAt: "2023-08-14", vip: true, childActive: true },
  { id: "parent-009", name: "Cho Cho", phone: "09 421 555 009", children: ["Nandar Hlaing"], branchName: "Yangon", viber: false, royalTier: null, joinedAt: "2025-09-01", vip: false, childActive: false },
  { id: "parent-010", name: "Su Hla", phone: "09 421 555 010", children: ["Aung Myat Kyaw"], branchName: "Yangon", viber: true, royalTier: "PLATINUM", joinedAt: "2024-02-10", vip: true, childActive: true },
  { id: "parent-011", name: "Thiri Nanda", phone: "09 421 555 011", children: ["Ye Kyaw Thu", "Honey Su Latt"], branchName: "Yangon", viber: true, royalTier: "DIAMOND", joinedAt: "2022-11-05", vip: true, childActive: true },
  { id: "parent-012", name: "Aye Aye Mon", phone: "09 421 555 012", children: ["Khant Nyi Nyi"], branchName: "Mandalay", viber: true, royalTier: "VIP", joinedAt: "2023-06-19", vip: true, childActive: true },
]
