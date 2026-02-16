'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function updateSettings(prevState, formData) {
  const updates = []
  
  // Define allowed keys to prevent pollution
  const allowedKeys = [
    'site_name', 'site_description', 'about_us', 'logo_url', 'logo_type',
    'phone', 'whatsapp', 'email', 'address',
    'facebook', 'twitter', 'instagram', 'linkedin'
  ]

  for (const key of allowedKeys) {
    const value = formData.get(key)
    if (value !== null) {
      updates.push(
        prisma.setting.upsert({
          where: { key },
          update: { value: value.toString() },
          create: { key, value: value.toString() }
        })
      )
    }
  }

  try {
    await prisma.$transaction(updates)
    revalidatePath('/admin/settings')
    return { success: 'تم حفظ الإعدادات بنجاح' }
  } catch (error) {
    console.error('Failed to update settings:', error)
    return { error: 'حدث خطأ أثناء حفظ الإعدادات' }
  }
}
