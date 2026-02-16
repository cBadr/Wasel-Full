'use server'

import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

export async function uploadFile(formData) {
  try {
    const file = formData.get('file')

    if (!file) {
      return { error: 'No file uploaded' }
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const filename = `${uuidv4()}-${file.name.replace(/\s+/g, '-')}`
    const uploadDir = path.join(process.cwd(), 'public', 'uploads')

    // Create uploads directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }

    const filePath = path.join(uploadDir, filename)
    fs.writeFileSync(filePath, buffer)

    return { url: `/uploads/${filename}` }
  } catch (error) {
    console.error('Error uploading file:', error)
    return { error: 'Error uploading file' }
  }
}
