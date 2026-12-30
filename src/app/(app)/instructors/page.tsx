import { redirect } from "next/navigation"

/** `/instructors` — merged into the Teaching team list, same as the client app. */
export default function Page() {
  redirect("/teachers")
}
