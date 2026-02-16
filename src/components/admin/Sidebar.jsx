'use client'

import Link from 'next/link'
import { LayoutDashboard, Users, ShoppingBag, Settings, LogOut, FileText, Layers, MessageSquare, Handshake, Star } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const sidebarLinks = [
  { name: 'لوحة التحكم', href: '/admin', icon: LayoutDashboard },
  { name: 'الطلبات', href: '/admin/orders', icon: ShoppingBag },
  { name: 'الخدمات', href: '/admin/services', icon: FileText },
  { name: 'الأقسام', href: '/admin/categories', icon: Layers },
  { name: 'شركاء النجاح', href: '/admin/partners', icon: Handshake },
  { name: 'آراء العملاء', href: '/admin/testimonials', icon: Star },
  { name: 'الرسائل', href: '/admin/messages', icon: MessageSquare },
  { name: 'المستخدمين', href: '/admin/users', icon: Users },
  { name: 'الإعدادات', href: '/admin/settings', icon: Settings }
]

export default function AdminSidebar () {
  const pathname = usePathname()

  return (
    <div className='w-64 bg-card border-l min-h-screen p-4 flex flex-col'>
      <div className='mb-8'>
        <h1 className='text-2xl font-bold text-primary'>لوحة الإدارة</h1>
      </div>
      <nav className='flex-1 space-y-2'>
        {sidebarLinks.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className='w-5 h-5' />
              <span>{link.name}</span>
            </Link>
          )
        })}
      </nav>
      <div className='mt-auto pt-4 border-t'>
        <Link
          href='/api/auth/signout'
          className='flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors'
        >
          <LogOut className='w-5 h-5' />
          <span>تسجيل الخروج</span>
        </Link>
      </div>
    </div>
  )
}
