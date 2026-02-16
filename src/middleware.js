import { auth } from '@/auth'
import { NextResponse } from 'next/server'

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const { pathname } = req.nextUrl

  // Protect Admin Dashboard
  if (pathname.startsWith('/admin')) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL('/login', req.nextUrl))
    }
    if (req.auth.user.role !== 'ADMIN') {
      return NextResponse.redirect(new URL('/dashboard', req.nextUrl)) // Redirect user to their dashboard instead of home
    }
  }

  // Protect User Dashboard
  if (pathname.startsWith('/dashboard')) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL('/login', req.nextUrl))
    }
  }

  // Redirect if already logged in
  if ((pathname.startsWith('/login') || pathname.startsWith('/register')) && isLoggedIn) {
    if (req.auth.user.role === 'ADMIN') {
      return NextResponse.redirect(new URL('/admin', req.nextUrl))
    }
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl))
  }
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
}
