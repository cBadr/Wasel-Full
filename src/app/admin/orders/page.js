import prisma from '@/lib/prisma'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import OrderRow from '@/components/admin/OrderRow'

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
    include: { user: true, service: true }
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">إدارة الطلبات</h1>
      <Card>
        <CardHeader>
          <CardTitle>سجل الطلبات ({orders.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <table className="w-full text-sm text-right">
              <thead className="bg-gray-100 text-gray-700 border-b">
                <tr>
                  <th className="p-4 font-semibold">رقم الطلب</th>
                  <th className="p-4 font-semibold">العميل</th>
                  <th className="p-4 font-semibold">الخدمة</th>
                  <th className="p-4 font-semibold">الحالة</th>
                  <th className="p-4 font-semibold">التاريخ</th>
                </tr>
              </thead>
              <tbody className="divide-y bg-white">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">لا توجد طلبات حتى الآن</td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <OrderRow key={order.id} order={order} />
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
