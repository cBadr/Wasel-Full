import RegisterForm from '@/components/auth/RegisterForm'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata = {
  title: 'إنشاء حساب - واصل للخدمات الإعلانية',
  description: 'أنشئ حسابك الجديد',
}

export default function RegisterPage() {
  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">إنشاء حساب جديد</CardTitle>
        <CardDescription className="text-center">
          أدخل بياناتك لإنشاء حساب جديد
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm />
      </CardContent>
    </Card>
  )
}
