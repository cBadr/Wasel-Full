import Sidebar from '@/components/dashboard/Sidebar'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'

export const metadata = {
  title: 'لوحة التحكم - واصل للخدمات الإعلانية',
  description: 'لوحة تحكم العميل',
}

export default async function DashboardLayout({ children }) {
  const session = await auth()
  
  if (!session) {
    redirect('/login')
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">مرحباً، {session.user.name}</h1>
            <p className="text-sm text-muted-foreground">أهلاً بك في لوحة التحكم الخاصة بك</p>
          </div>
          <div className="flex items-center gap-4">
            {/* We can add notifications or profile dropdown here */}
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}
