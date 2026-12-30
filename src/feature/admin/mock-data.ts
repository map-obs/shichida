import type { Setting, Tier } from "./types"

export const MOCK_BUSINESS_RULES: Setting[] = [
  { key: "leaveMedicalLimit", label: "Medical leave allowance per 6-month term", value: 2, pending: false, help: "The number of medical leaves allowed in a six-month term." },
  { key: "leaveNoticeHours", label: "Notice required before class", value: 2, pending: false, help: "Parents should notify Customer Service at least this many hours before class." },
  { key: "blockPackageDays", label: "On hold allowance by package", value: { "12 sessions": 30, "24 sessions": 60, "36 sessions": 90 }, pending: false, help: "Maximum on-hold days by package size." },
  { key: "longBlockMonths", label: "Long block threshold (months)", value: 3, pending: false, help: "An approved block at or above this length is marked Long-Block." },
  { key: "validMonths", label: "Package validity (months)", value: { "12 sessions": 6, "24 sessions": 9, "36 sessions": 12 }, pending: false, help: "How long a package remains valid after enrollment." },
  { key: "expiryNoticeDays", label: "Package expiry reminder (days)", value: 14, pending: false, help: "Show a reminder when a package is this close to expiry." },
  { key: "attendanceCodes", label: "Attendance status labels", value: ["Present", "Absent", "On hold", "Make-up"], pending: false, help: "Statuses used when recording class attendance." },
  { key: "sessionsPerSection", label: "Sessions per learning section", value: 12, pending: false, help: "The standard number of sessions in one section." },
  { key: "classChangeNoticeMonths", label: "Class-time change notice", value: 1, pending: false, help: "Advance notice required before changing a class time." },
  { key: "trialValidityDays", label: "Trial request validity (days)", value: 14, pending: false, help: "How long a trial request remains open." },
  { key: "reserveHoldDays", label: "Reserved class hold (days)", value: 7, pending: false, help: "Time a reserved place is held before confirmation." },
  { key: "registrationFee", label: "Registration fee", value: 30000, pending: false, help: "One-time registration fee shown during enrollment." },
  { key: "paymentGraceDays", label: "Payment grace period (days)", value: 7, pending: false, help: "Unpaid balances beyond this period are flagged for follow-up." },
  { key: "paymentMustBeVerifiedByDifferentPerson", label: "Payment must be verified by a different person", value: true, pending: false, help: "A staff member other than the recorder must verify the payment." },
  { key: "refundRequestDays", label: "Refund processing target (days)", value: 60, pending: false, help: "Target time to complete an approved written refund request." },
  { key: "renewalOpenAtSession", label: "Open renewal follow-up at session", value: 9, pending: false, help: "Start renewal follow-up when the student reaches this session." },
  { key: "ruleChangeNoticeDays", label: "Notice before rule changes (days)", value: 30, pending: false, help: "Advance notice to families before a service-rule change takes effect." },
  { key: "daDueSessions", label: "Developmental assessment sessions", value: [9, 10], pending: false, help: "Sessions when the developmental assessment is due in each section." },
  { key: "progressReportShareOnApproval", label: "Share progress report after approval", value: true, pending: false, help: "Approved reports become available to the parent." },
  { key: "parentMeetingCheckpoints", label: "Parent meeting checkpoints", value: [4, 11, 12], pending: false, help: "Sessions used for parent-teacher progress discussions." },
  { key: "awardAttendanceThreshold", label: "Attendance award threshold (%)", value: 90, pending: false, help: "Minimum attendance percentage for an attendance award." },
  { key: "royalPointsPerMonth", label: "Royal Club points per attended month", value: 10, pending: false, help: "Points credited for each qualifying month of attendance." },
  { key: "teachersCanSeeParentContactInfo", label: "Teachers can see parent contact info", value: false, pending: false, help: "When off, instructors only see the parent name." },
  { key: "salesMonthlyTarget", label: "Monthly sales target", value: 15000000, pending: false, help: "Default monthly sales target used in reports." },
  { key: "specialDecideRoles", label: "Roles that decide special / emergency cases", value: ["CEO", "CO", "ADMIN"], pending: false, help: "Customer Service can submit a case; selected roles decide it." },
]

export const MOCK_ROYAL_TIERS: Tier[] = [
  { name: "Seed", min: 0, months: 0, minReferrals: 0, minSocialPosts: 0, discountPct: 0, discount: "No discount", benefits: ["Welcome recognition"], pending: false },
  { name: "Bronze", min: 100, months: 3, minReferrals: 0, minSocialPosts: 0, discountPct: 3, discount: "3% off next payment", benefits: ["Member certificate", "Birthday greeting"], pending: false },
  { name: "Silver", min: 250, months: 6, minReferrals: 1, minSocialPosts: 1, discountPct: 5, discount: "5% off next payment", benefits: ["Priority event access", "Member certificate"], pending: false },
  { name: "Gold", min: 500, months: 12, minReferrals: 2, minSocialPosts: 2, discountPct: 8, discount: "8% off next payment", benefits: ["Priority event access", "Exclusive family activities"], pending: false },
  { name: "Platinum", min: 900, months: 18, minReferrals: 3, minSocialPosts: 3, discountPct: 10, discount: "10% off next payment", benefits: ["VIP event access", "Exclusive family activities", "Recognition award"], pending: false },
]
