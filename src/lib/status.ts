export function displayCode(text: string) {
  return text
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export const STATUS_STYLE: Record<string, string> = {
  ACTIVE: "green",
  Active: "green",
  INACTIVE: "slate",
  Inactive: "slate",
  PENDING: "amber",
  Pending: "amber",
  APPROVED: "green",
  Approved: "green",
  REJECTED: "red",
  Rejected: "red",
}
