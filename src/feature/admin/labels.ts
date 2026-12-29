export const PERMISSION_SET_LABEL: Record<string, string> = {
  EXECUTIVE: "Management (CEO / CO)",
  ADMINISTRATION: "Administration",
  BRANCH_MANAGEMENT: "Branch management",
  SALES_MANAGEMENT: "Sales management",
  SALES: "Sales",
  RELATIONSHIP_SALES: "Relationship / sales",
  OPERATIONS: "Operations",
  TEACHING_APPROVAL: "Teaching + approval",
  TEACHING: "Teaching",
  PARENT_PORTAL: "Parent portal",
}

export const DATA_SCOPE_LABEL: Record<string, string> = {
  ALL_BRANCHES: "All branches",
  OWN_BRANCH: "Own branch",
  OWN_CLASSES: "Own classes",
  OWN_CHILDREN: "Own children",
}

/** Fallback when the backend's `jobTitleLabels` lacks a title (the old page's JOB_TITLE_LABEL). */
export const JOB_TITLE_LABEL: Record<string, string> = {
  CEO: "CEO",
  CO: "CO",
  ADMIN: "Admin",
  CENTER_MANAGER: "Center Manager",
  SALE_MANAGER: "Sale Manager",
  SALE: "Sale",
  RM: "RM",
  CS: "CS",
  HI: "HI (Head Instructor)",
  INSTRUCTOR: "Instructor",
  PARENT: "Parent",
}
