import prisma from '@/lib/prisma'
import { auth } from '@/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

export default async function OrdersPage() {
  const session = await auth()
  const userId = session?.user?.id

  const orders = await prisma.order.findMany({
    where: { userId },
    include: { service: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">طلباتي</h1>
      <Card>
        <CardHeader>
          <CardTitle>قائمة الطلبات</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>الخدمة</TableHead>
                <TableHead>التاريخ</TableHead>
                <TableHead>السعر</TableHead>
                <TableHead>الحالة</TableHead>
                <TableHead>حالة الدفع</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.service.title}</TableCell>
                  <TableCell>{new Date(order.createdAt).toLocaleDateString('ar-EG')}</TableCell>
                  <TableCell>{order.amount} ج.م</TableCell>
                  <TableCell>
                    <Badge variant={
                      order.status === 'COMPLETED' ? 'success' :
                      order.status === 'PENDING' ? 'warning' :
                      order.status === 'PROCESSING' ? 'info' : 'destructive'
                    }>
                      {order.status === 'COMPLETED' ? 'مكتمل' :
                       order.status === 'PENDING' ? 'قيد الانتظار' :
                       order.status === 'PROCESSING' ? 'قيد التنفيذ' : 'ملغي'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={order.paymentStatus === 'PAID' ? 'success' : 'outline'}>
                      {order.paymentStatus === 'PAID' ? 'مدفوع' : 'غير مدفوع'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
              {orders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    لا توجد طلبات حتى الآن
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
