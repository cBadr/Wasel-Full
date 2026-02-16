import AdminSidebar from '@/components/admin/Sidebar'

export default function AdminLayout ({ children }) {
  return (
    <div className='flex min-h-screen bg-muted/40'>
      <AdminSidebar />
      <div className='flex-1 flex flex-col'>
        <main className='flex-1 p-6 overflow-auto'>{children}</main>
      </div>
    </div>
  )
}
