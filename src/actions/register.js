'use server'

import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function register (prevState, formData) {
  const name = formData.get('name')
  const email = formData.get('email')
  const password = formData.get('password')

  if (!email || !password || !name) {
    return { error: 'جميع الحقول مطلوبة' }
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return { error: 'البريد الإلكتروني مسجل بالفعل' }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: 'USER'
      }
    })

    return { success: true }
  } catch (error) {
    console.error('Registration error:', error)
    return { error: 'حدث خطأ أثناء التسجيل' }
  }
}
