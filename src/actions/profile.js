'use server'

import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { revalidatePath } from 'next/cache'

export async function updateProfile(prevState, formData) {
  const session = await auth()
  
  if (!session) {
    return { error: 'يجب تسجيل الدخول أولاً' }
  }

  const userId = session.user.id
  const name = formData.get('name')
  const phone = formData.get('phone')
  const company = formData.get('company')
  const jobTitle = formData.get('jobTitle')
  const bio = formData.get('bio')
  const address = formData.get('address')
  const city = formData.get('city')
  const country = formData.get('country')

  try {
    await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        phone,
        company,
        jobTitle,
        bio,
        address,
        city,
        country
      }
    })

    revalidatePath('/dashboard/profile')
    return { success: 'تم تحديث الملف الشخصي بنجاح' }
  } catch (error) {
    console.error('Profile update error:', error)
    return { error: 'حدث خطأ أثناء تحديث الملف الشخصي' }
  }
}
