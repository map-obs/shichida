import { ProfilePage } from "@/feature/profile/pages/ProfilePage"
import { AppHeader } from "@/layout/AppHeader"

export default function AccountPage() {
  return (
    <>
      <AppHeader
        title="My account"
        showHowTo={false}
        subtitle="Your details as the company has them. You can change your own password below."
      />
      <ProfilePage />
    </>
  )
}
