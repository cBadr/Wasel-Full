'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function Hero ({ settings }) {
  const siteName = settings?.site_name || 'واصل للخدمات الإعلانية المتكاملة'
  const siteDesc = settings?.site_description || 'شركة واصل للخدمات الإعلانية المتكاملة تقدم لك أحدث الحلول التقنية والتسويقية لنمو أعمالك.'

  return (
    <section className='relative bg-gradient-to-br from-primary/10 via-background to-background py-20 md:py-32 overflow-hidden'>
      <div className='container mx-auto px-4 relative z-10'>
        <div className='max-w-3xl mx-auto text-center'>
          <h1 className='text-4xl md:text-6xl font-extrabold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000'>
            نحول رؤيتك إلى <span className='text-primary'>واقع رقمي</span>
          </h1>
          <p className='text-xl text-muted-foreground mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200'>
            {siteDesc}
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300'>
            <Link href='/services'>
              <Button size='lg' className='w-full sm:w-auto text-lg px-8 gap-2'>
                اكتشف خدماتنا
                <ArrowLeft className='w-5 h-5' />
              </Button>
            </Link>
            <Link href='/contact'>
              <Button variant='outline' size='lg' className='w-full sm:w-auto text-lg px-8'>
                تواصل معنا
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className='absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl' />
      <div className='absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl' />
    </section>
  )
}
