'use client'

import { CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  'لوحة تحكم احترافية لإدارة موقعك بالكامل',
  'تكامل مع خدمات Google (Analytics, Ads, Search Console)',
  'ربط مباشر مع منصات التواصل (WhatsApp, Facebook, Telegram)',
  'تصميم عصري متجاوب مع جميع الأجهزة',
  'نظام طلب خدمات سهل وسريع',
  'دعم فني متواصل وحماية عالية'
]

export default function Features () {
  return (
    <section className='py-20 bg-muted/50 overflow-hidden'>
      <div className='container mx-auto px-4'>
        <div className='grid gap-10 lg:grid-cols-2 items-center'>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='space-y-6'
          >
            <h2 className='text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl'>
              لماذا تختار <span className='text-primary'>واصل</span>؟
            </h2>
            <p className='text-lg text-muted-foreground'>
              نحن نقدم أكثر من مجرد خدمة، نحن نقدم شراكة نجاح مستدامة من خلال حلول تقنية متقدمة وتكاملات ذكية تساعدك على النمو والانتشار.
            </p>
            <ul className='grid gap-4 mt-8'>
              {features.map((feature, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className='flex items-center gap-3'
                >
                  <div className='bg-primary/10 p-1 rounded-full'>
                    <CheckCircle2 className='h-5 w-5 text-primary' />
                  </div>
                  <span className='text-foreground font-medium'>{feature}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className='relative'
          >
            <div className='aspect-video bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl border shadow-lg flex items-center justify-center p-8 relative overflow-hidden group hover:shadow-2xl transition-all duration-500'>
              <div className='absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]' />
              <div className='text-center relative z-10 transform group-hover:scale-105 transition-transform duration-500'>
                <h3 className='text-2xl font-bold mb-2'>تكامل تام</h3>
                <p className='text-muted-foreground'>نربط موقعك بكل الأدوات التي تحتاجها</p>
                <div className='flex gap-4 justify-center mt-6 opacity-70'>
                  {/* Icons representing integrations */}
                  <div className='w-12 h-12 bg-white rounded-full shadow flex items-center justify-center text-xs font-bold text-blue-500 hover:scale-110 transition-transform cursor-pointer'>G</div>
                  <div className='w-12 h-12 bg-white rounded-full shadow flex items-center justify-center text-xs font-bold text-blue-700 hover:scale-110 transition-transform cursor-pointer'>FB</div>
                  <div className='w-12 h-12 bg-white rounded-full shadow flex items-center justify-center text-xs font-bold text-green-500 hover:scale-110 transition-transform cursor-pointer'>WA</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
