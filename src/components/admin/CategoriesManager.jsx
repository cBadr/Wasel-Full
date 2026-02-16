'use client'

import { useState } from 'react'
import CategoryForm from './CategoryForm'
import CategoriesList from './CategoriesList'

export default function CategoriesManager({ categories }) {
  const [editingCategory, setEditingCategory] = useState(null)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-1">
        <CategoryForm 
          key={editingCategory?.id || 'new'}
          category={editingCategory} 
          onCancel={() => setEditingCategory(null)}
          onSuccess={() => setEditingCategory(null)}
        />
      </div>
      <div className="md:col-span-2">
        <CategoriesList 
          categories={categories} 
          onEdit={setEditingCategory} 
        />
      </div>
    </div>
  )
}
