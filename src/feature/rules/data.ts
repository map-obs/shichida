export type RuleSection = {
  id: string
  title: string
  rules: { text: string; enforced?: string }[]
}

export const RULES_VERSION = "January 2025 update"

export const ENROLLMENT_PLEDGE =
  "I pledge to develop a better relationship with my child and actively complete activities at home to draw out his/her abilities."

export const RULES_ACKNOWLEDGEMENT =
  "As the student's parent / guardian, I have read and understood the Shichida Myanmar service rules and regulations, and I agree to follow them."

export const SCHOOL_RULES: RuleSection[] = [
  {
    id: "requirement",
    title: "Requirements",
    rules: [
      { text: "Each class is 50 minutes. One parent or guardian must attend the class together with the child." },
      { text: "Please arrive 15 minutes before class starts." },
      { text: "Feed the child before class — feeding or eating in the classroom is not allowed." },
      { text: "Please put a diaper on the child if needed." },
      { text: "In class, the child and guardian must wear socks; please dress neatly and comfortably." },
      { text: "Phones must be on silent mode in class." },
      { text: "Please discuss the child's progress and any related matters with the instructor." },
    ],
  },
  {
    id: "guardian",
    title: "Guardian responsibility",
    rules: [
      { text: "No recording of any kind — photo, audio or video — during class." },
      { text: "Materials provided by the school may not be copied, shared or resold." },
      { text: "The child takes the Developmental Test at sessions 9–10 of every 12-session section so the guardian and instructor can discuss progress and needs.", enforced: "DA test due at sessions 9–10; Customer Service reminds the parent at session 8" },
      { text: "A child is entitled to 2 Medical Leaves per 6-month term, with a medical certificate. Make-up classes are given only for leave notified in advance with a medical certificate; there is no make-up for an absence without notice.", enforced: "Leave requests and make-up scheduling" },
      { text: "To be absent, inform Customer Service at least 2 hours before class by phone, Viber or the Facebook Page.", enforced: "Late-notice flag on leave requests" },
      { text: "To cancel a leave, inform Customer Service by phone. A child who returns without informing the school may not be admitted to class." },
    ],
  },
  {
    id: "service",
    title: "Service agreement",
    rules: [
      { text: "Make-up classes are led by a Shichida instructor at suitable times arranged by Customer Service; please attend as scheduled." },
      { text: "A student must have attended at least 1 month before changing class time.", enforced: "Class-time changes" },
      { text: "To change class time, inform Customer Service 1 month in advance; otherwise the class slot is lost and the student goes back to the waiting list.", enforced: "Class-time changes" },
      { text: "After a class-time change the student must attend at least 3 months — class time can be changed only once every 3 months.", enforced: "Class-time changes" },
      { text: "To pause during the course, inform Customer Service before payment. A Block runs from the 1st to the last day of the month (whole months) and needs a Block form. To keep the current class slot while not paying, pay a Seat Deposit of one month's fee in advance.", enforced: "Block leave requests" },
      { text: "A suspension lasts at most 6 months and can be used once every 3 months. Beyond 6 months the suspension lapses and the class time is released.", enforced: "Block leave requests" },
      { text: "During a suspension the slot is held for up to 30 days. After a suspension of 1 month or more, the Developmental Test is taken again on return and the class time or teacher may change." },
      { text: "To return after stopping, inform Customer Service 1 month in advance; otherwise the slot is lost and the student goes to the waiting list." },
      { text: "Instructor and schedule changes are announced to guardians 1 month in advance wherever possible." },
      { text: "In unavoidable circumstances face-to-face classes may be suspended for up to 6 months; the Shichida Cloud Service is provided instead." },
    ],
  },
  {
    id: "payment",
    title: "Payment terms",
    rules: [
      { text: "Fees can be paid in cash, by bank transfer, or by mobile banking / digital payment." },
      { text: "If a bank or digital payment has not reached Shichida Myanmar's account within 24 hours, the service is not provided." },
      { text: "Registration fees for face-to-face classes are non-refundable for any reason.", enforced: "Registration fee dialog" },
      { text: "Fee changes are announced 30 days in advance." },
      { text: "Course fees must be paid at least 7 days before the first class.", enforced: "Enrolment checks the registration fee" },
      { text: "If two siblings are enrolled and one stops, the remaining fee can be transferred to the other." },
      { text: "When all paid classes are used and the family does not wish to continue, inform Customer Service 2 weeks before stopping." },
      { text: "If payment is not made within 7 days after the due date, the student is automatically withdrawn.", enforced: "Fees — unpaid over 7 days flagged as Withdraw" },
      { text: "No refunds if classes cannot be held because of a natural disaster, war, epidemic or similar event." },
      { text: "If face-to-face classes cannot be provided for such reasons, the Shichida Cloud Service is provided instead." },
    ],
  },
  {
    id: "cancellation",
    title: "Service cancellation & return policy",
    rules: [
      { text: "Once fees are paid and classes have started, the service cannot be cancelled or refunded." },
      { text: "If the child has not attended any class, the course fee (not the registration fee) can be refunded on a written request stating the reason." },
      { text: "Refunds are paid within 60 days of the written request." },
      { text: "Valuable materials issued to a student who then never attends must be returned in their original condition; damaged items are charged at the school's set price." },
      { text: "These rules may change; guardians are informed 30 days before a change takes effect." },
    ],
  },
]

export const PARENT_GUIDE = [
  { title: "Before class", items: ["Come 10–15 minutes early", "One guardian per child", "Eat light food and drink", "Wear a diaper", "Wear socks", "Wear warm clothes", "Go to the toilet", "Leave your belongings outside"] },
  { title: "In class", items: ["Class is 50 minutes", "One guardian per child", "No smoking", "No photos", "No video", "No recording", "No phone in class", "No dangerous material"] },
  { title: "Reminder", items: ["Call Customer Service for leave", "No presents for staff", "No copying or distributing materials"] },
  { title: "Importance at home", items: ["Eat healthy food", "Get enough sleep", "Make 10–30 minutes of enjoyable daily practice", "Learn from the environment (not TV)", "Give quality time — show love, kindness and empathy", "Praise often", "Accept your child just as they are"] },
]
