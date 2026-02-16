'use client'

import Link from 'next/link'
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer ({ settings }) {
  const currentYear = new Date().getFullYear()
  const siteName = settings?.site_name || 'واصل'
  const address = settings?.address || 'القاهرة، مصر'
  const phone = settings?.phone || '+201016966066'
  const email = settings?.email || 'info@wasel.com'

  return (
    <footer className='bg-secondary text-secondary-foreground py-12 mt-16'>
      <div className='container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8'>
        {/* Company Info */}
        <div className='col-span-1 md:col-span-2'>
          <h3 className='text-2xl font-bold mb-4'>واصل للخدمات الإعلانية المتكاملة</h3>
          <p className='text-muted-foreground mb-4 max-w-sm'>
            شريكك الاستراتيجي في النمو الرقمي. نقدم حلولاً مبتكرة للتسويق، وتصميم المواقع، والهوية البصرية لتعزيز حضورك الرقمي.
          </p>
          <div className='flex gap-4'>
            <a href='#' className='text-muted-foreground hover:text-primary transition-colors'>
              <Facebook className='w-5 h-5' />
            </a>
            <a href='#' className='text-muted-foreground hover:text-primary transition-colors'>
              <Twitter className='w-5 h-5' />
            </a>
            <a href='#' className='text-muted-foreground hover:text-primary transition-colors'>
              <Instagram className='w-5 h-5' />
            </a>
            <a href='#' className='text-muted-foreground hover:text-primary transition-colors'>
              <Linkedin className='w-5 h-5' />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className='text-lg font-semibold mb-4'>روابط سريعة</h4>
          <ul className='space-y-2'>
            <li>
              <Link href='/services' className='text-muted-foreground hover:text-primary transition-colors'>
                خدماتنا
              </Link>
            </li>
            <li>
              <Link href='/about' className='text-muted-foreground hover:text-primary transition-colors'>
                من نحن
              </Link>
            </li>
            <li>
              <Link href='/contact' className='text-muted-foreground hover:text-primary transition-colors'>
                تواصل معنا
              </Link>
            </li>
            <li>
              <Link href='/blog' className='text-muted-foreground hover:text-primary transition-colors'>
                المدونة
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className='text-lg font-semibold mb-4'>تواصل معنا</h4>
          <ul className='space-y-3'>
            <li className='flex items-start gap-3'>
              <MapPin className='w-5 h-5 text-primary mt-1' />
              <span className='text-muted-foreground'>{address}</span>
            </li>
            <li className='flex items-center gap-3'>
              <Phone className='w-5 h-5 text-primary' />
              <span className='text-muted-foreground'>{phone}</span>
            </li>
            <li className='flex items-center gap-3'>
              <Mail className='w-5 h-5 text-primary' />
              <span className='text-muted-foreground'>{email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className='container mx-auto px-4 mt-12 pt-8 border-t border-border text-center text-muted-foreground text-sm'>
        <p>© {currentYear} {siteName}. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  )
}
