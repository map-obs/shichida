export type StudentStatus = "ACTIVE" | "WITHDRAWING" | "BLOCK" | "LONG_BLOCK" | "RESERVED" | "WITHDRAW" | "COMPLETED" | "NOT_ENROLLED"

export type Student = {
  id: string
  name?: string | null
  nickName?: string | null
  registrationNo?: string | null
  membershipId?: string | null
  gender?: string | null
  dob?: string | null
  joinedAt?: string | null
  status?: StudentStatus | string | null
  branch?: { short?: string | null; name?: string | null } | null
  parent?: { name?: string | null; fatherName?: string | null; motherName?: string | null; phone?: string | null; town?: string | null } | null
  enrollment?: { class?: { id?: string | null; name?: string | null; code?: string | null; level?: string | null } | null; package?: { name?: string | null; sessions?: number | null } | null; held?: number | null } | null
  class?: { id?: string | null; name?: string | null; code?: string | null; level?: string | null } | null
  package?: { name?: string | null } | null
  classesUsed?: number | null
  daResults?: string[] | null
  referralFrom?: string | null
  waitingRemark?: string | null
}

