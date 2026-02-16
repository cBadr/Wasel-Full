import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import UserRow from '@/components/admin/UserRow'

export default async function UsersPage() {
  const session = await auth()
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">إدارة المستخدمين والصلاحيات</h1>
      <Card>
        <CardHeader>
          <CardTitle>قائمة المستخدمين ({users.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <table className="w-full text-sm text-right">
              <thead className="bg-gray-100 text-gray-700 border-b">
                <tr>
                  <th className="p-4 font-semibold">الاسم</th>
                  <th className="p-4 font-semibold">البريد الإلكتروني</th>
                  <th className="p-4 font-semibold">الهاتف</th>
                  <th className="p-4 font-semibold">الدور</th>
                  <th className="p-4 font-semibold">تاريخ التسجيل</th>
                  <th className="p-4 font-semibold">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y bg-white">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-500">لا يوجد مستخدمين</td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <UserRow key={user.id} user={user} currentUserId={session?.user?.id} />
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
