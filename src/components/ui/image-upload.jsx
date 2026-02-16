'use client'

import { useState, useId } from 'react'
import { Button } from '@/components/ui/button'
import { uploadFile } from '@/actions/upload'
import Image from 'next/image'

export default function ImageUpload({ value, onChange, label = 'Upload Image' }) {
  const [loading, setLoading] = useState(false)
  const id = useId()

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setLoading(true)
    const formData = new FormData()
    formData.append('file', file)

    const result = await uploadFile(formData)
    
    if (result.url) {
      onChange(result.url)
    } else {
      console.error('Upload failed')
    }
    setLoading(false)
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Button
          type="button"
          variant="outline"
          disabled={loading}
          onClick={() => document.getElementById(id).click()}
        >
          {loading ? 'جاري الرفع...' : label}
        </Button>
        <input
          id={id}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
        {value && (
           <Button 
             type="button" 
             variant="destructive" 
             size="sm" 
             onClick={() => onChange('')}
           >
             حذف
           </Button>
        )}
      </div>
      
      {value && (
        <div className="relative w-40 h-40 border rounded-md overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  )
}
