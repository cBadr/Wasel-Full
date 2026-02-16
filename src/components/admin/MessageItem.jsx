'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { deleteMessage } from '@/actions/messages'

export default function MessageItem({ msg }) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    if (confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
      setIsDeleting(true)
      await deleteMessage(msg.id)
      setIsDeleting(false)
    }
  }

  return (
    <Card className="relative group">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{msg.subject || 'بدون عنوان'}</CardTitle>
            <p className="text-sm text-gray-500 mt-1">
              {msg.name} ({msg.email}) {msg.phone && `| ${msg.phone}`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">
              {new Date(msg.createdAt).toLocaleDateString('ar-EG')}
            </span>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleDelete} 
              disabled={isDeleting}
              className="text-red-500 hover:text-red-700 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 whitespace-pre-wrap">{msg.content}</p>
      </CardContent>
    </Card>
  )
}
