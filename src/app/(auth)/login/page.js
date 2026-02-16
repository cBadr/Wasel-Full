import LoginForm from '@/components/auth/LoginForm'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata = {
  title: 'تسجيل الدخول - واصل للخدمات الإعلانية',
  description: 'سجل دخولك إلى حسابك',
}

export default function LoginPage() {
  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">تسجيل الدخول</CardTitle>
        <CardDescription className="text-center">
          أدخل بريدك الإلكتروني وكلمة المرور للدخول
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LoginForm />
      </CardContent>
    </Card>
  )
}
