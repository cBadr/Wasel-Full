import { auth } from '@/auth'
import ChangePasswordForm from '@/components/dashboard/ChangePasswordForm'

export default async function SettingsPage() {
  const session = await auth()
  
  if (!session) return null

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">الإعدادات</h1>
      <ChangePasswordForm userId={session.user.id} />
    </div>
  )
}
