'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Phone, Mail, Facebook, Youtube, User, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { usePathname } from 'next/navigation'
import { getSession } from 'next-auth/react' // We can't use server auth here, need client check or pass session as prop

export default function Header ({ settings, session }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const phone = settings?.phone || '+201016966066'
  const email = settings?.email || 'info@wasel.com'
  const facebook = settings?.facebook || '#'
  const twitter = settings?.twitter || '#'
  const instagram = settings?.instagram || '#'
  const linkedin = settings?.linkedin || '#'
  const siteName = settings?.site_name || 'واصل'

  const navigation = [
    { name: 'الرئيسية', href: '/' },
    { name: 'خدماتنا', href: '/services' },
    { name: 'من نحن', href: '/about' },
    { name: 'تواصل معنا', href: '/contact' }
  ]

  return (
    <header className='bg-white shadow-sm sticky top-0 z-50'>
      {/* Top Bar */}
      <div className='bg-primary text-primary-foreground py-2 text-sm hidden md:block'>
        <div className='container mx-auto px-4 flex justify-between items-center'>
          <div className='flex items-center gap-4'>
            <a href={`tel:${phone}`} className='flex items-center gap-2 hover:text-accent'>
              <Phone className='w-4 h-4' />
              <span>{phone}</span>
            </a>
            <a href={`mailto:${email}`} className='flex items-center gap-2 hover:text-accent'>
              <Mail className='w-4 h-4' />
              <span>{email}</span>
            </a>
          </div>
          <div className='flex items-center gap-4'>
            {settings?.facebook && (
              <a href={facebook} target='_blank' rel='noopener noreferrer' className='hover:text-accent'>
                <Facebook className='w-4 h-4' />
              </a>
            )}
            {/* 
            <a href='#' target='_blank' rel='noopener noreferrer' className='hover:text-accent'>
              <Youtube className='w-4 h-4' />
            </a> 
            */}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className='container mx-auto px-4 py-4'>
        <div className='flex justify-between items-center'>
          {/* Logo */}
          <Link href='/' className='text-2xl font-bold text-primary flex items-center gap-2'>
            {settings?.logo_type === 'image' && settings?.logo_url ? (
              <img src={settings.logo_url} alt={siteName} className="h-10 w-auto object-contain" />
            ) : (
              <div className='w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white'>
                {siteName.substring(0, 2)}
              </div>
            )}
            {settings?.logo_type !== 'image' && <span>{siteName}</span>}
          </Link>

          <nav className='hidden md:flex items-center gap-6'>
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname === item.href ? 'text-primary' : 'text-foreground/60'
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className='hidden md:flex items-center gap-4'>
            {session?.user ? (
              <div className="flex items-center gap-4">
                <Link href={session.user.role === 'ADMIN' ? '/admin' : '/dashboard'}>
                  <Button variant="outline" className="gap-2">
                    <User className="h-4 w-4" />
                    {session.user.name || 'حسابي'}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href='/login'>
                  <Button variant='ghost'>تسجيل الدخول</Button>
                </Link>
                <Link href='/register'>
                  <Button>إنشاء حساب</Button>
                </Link>
              </div>
            )}
          </div>

          <button
            className='md:hidden p-2 text-foreground'
            onClick={toggleMenu}
            aria-label='Toggle menu'
          >
            {isMenuOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className='md:hidden bg-background border-t p-4 absolute w-full shadow-lg'>
          <nav className='flex flex-col gap-4'>
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-lg font-medium transition-colors hover:text-primary',
                  pathname === item.href ? 'text-primary' : 'text-foreground/60'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            <div className="border-t my-4 pt-4">
              {session?.user ? (
                <Link
                  href={session.user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                  className="flex items-center gap-2 text-lg font-medium text-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="h-5 w-5" />
                  {session.user.name || 'حسابي'}
                </Link>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full">تسجيل الدخول</Button>
                  </Link>
                  <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full">إنشاء حساب</Button>
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
