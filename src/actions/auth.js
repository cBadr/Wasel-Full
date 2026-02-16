'use server'

import { signIn } from '@/auth'
import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { AuthError } from 'next-auth'

export async function register(formData) {
  try {
    const name = formData.get('name')
    const email = formData.get('email')
    const password = formData.get('password')
    const phone = formData.get('phone')

    if (!name || !email || !password) {
      return { error: 'جميع الحقول مطلوبة' }
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return { error: 'البريد الإلكتروني مستخدم بالفعل' }
    }

    let hashedPassword;
    try {
      hashedPassword = await bcrypt.hash(password, 10)
    } catch (err) {
      console.error('Bcrypt error:', err);
      return { error: 'حدث خطأ أثناء تشفير كلمة المرور' };
    }

    try {
      await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          phone,
          role: 'USER', // Default role
        },
      })
    } catch (err) {
      console.error('Prisma create user error:', err);
      return { error: 'حدث خطأ أثناء حفظ بيانات المستخدم' };
    }

    return { success: 'تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول.' }
  } catch (error) {
    console.error('Registration unexpected error:', error)
    return { error: `حدث خطأ غير متوقع: ${error.message}` }
  }
}

export async function authenticate(prevState, formData) {
  try {
    const email = formData.get('email')
    const password = formData.get('password')

    if (!email || !password) {
      return { error: 'البريد الإلكتروني وكلمة المرور مطلوبان' }
    }

    await signIn('credentials', {
      email,
      password,
      redirectTo: '/dashboard',
    })
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return { error: 'بيانات الدخول غير صحيحة' }
        default:
          return { error: 'حدث خطأ ما' }
      }
    }
    throw error
  }
}

export async function changePassword(prevState, formData) {
  try {
    const currentPassword = formData.get('currentPassword')
    const newPassword = formData.get('newPassword')
    const confirmPassword = formData.get('confirmPassword')
    const userId = formData.get('userId')

    if (!currentPassword || !newPassword || !confirmPassword) {
      return { error: 'جميع الحقول مطلوبة' }
    }

    if (newPassword !== confirmPassword) {
      return { error: 'كلمات المرور الجديدة غير متطابقة' }
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user) {
      return { error: 'المستخدم غير موجود' }
    }

    const isValid = await bcrypt.compare(currentPassword, user.password)

    if (!isValid) {
      return { error: 'كلمة المرور الحالية غير صحيحة' }
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)

    await prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    })

    return { success: 'تم تغيير كلمة المرور بنجاح' }
  } catch (error) {
    console.error('Change password error:', error)
    return { error: 'حدث خطأ غير متوقع' }
  }
}
