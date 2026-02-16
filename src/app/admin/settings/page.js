import prisma from '@/lib/prisma'
import SettingsForm from '@/components/admin/SettingsForm'

export default async function SettingsPage() {
  const settings = await prisma.setting.findMany()
  // Transform array to object for easier access in form
  const settingsMap = settings.reduce((acc, curr) => {
    acc[curr.key] = curr
    return acc
  }, {})

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">إعدادات الموقع</h1>
      <SettingsForm settings={settingsMap} />
    </div>
  )
}
