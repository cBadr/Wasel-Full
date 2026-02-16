'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { updateUserRole, deleteUser } from '@/actions/users'
import { Trash2 } from 'lucide-react'

export default function UserRow({ user, currentUserId }) {
  const [isUpdating, setIsUpdating] = useState(false)
  const isCurrentUser = user.id === currentUserId

  const handleRoleChange = async (newRole) => {
    if (isCurrentUser) return
    if (!confirm('هل أنت متأكد من تغيير صلاحيات هذا المستخدم؟')) return

    setIsUpdating(true)
    try {
      await updateUserRole(user.id, newRole)
    } catch (error) {
      alert(error.message)
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDelete = async () => {
    if (isCurrentUser) return
    if (!confirm('هل أنت متأكد من حذف هذا المستخدم نهائياً؟')) return

    setIsUpdating(true)
    try {
      await deleteUser(user.id)
    } catch (error) {
      alert(error.message)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <tr className="border-b hover:bg-gray-50 transition-colors">
      <td className="p-4 font-medium">{user.name}</td>
      <td className="p-4 text-sm text-gray-500">{user.email}</td>
      <td className="p-4">{user.phone || '-'}</td>
      <td className="p-4">
        <Select 
          defaultValue={user.role} 
          onValueChange={handleRoleChange} 
          disabled={isUpdating || isCurrentUser}
        >
          <SelectTrigger className="w-[140px] h-8">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="USER">مستخدم</SelectItem>
            <SelectItem value="ADMIN">مدير</SelectItem>
          </SelectContent>
        </Select>
      </td>
      <td className="p-4 text-sm text-gray-500">
        {new Date(user.createdAt).toLocaleDateString('ar-EG')}
      </td>
      <td className="p-4">
        {!isCurrentUser && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleDelete}
            disabled={isUpdating}
            className="text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </td>
    </tr>
  )
}
