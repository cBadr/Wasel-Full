import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import ProfileForm from '@/components/dashboard/ProfileForm'

export default async function ProfilePage() {
  const session = await auth()
  
  if (!session) return null

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  })

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">الملف الشخصي</h1>
      <ProfileForm user={user} />
    </div>
  )
}
