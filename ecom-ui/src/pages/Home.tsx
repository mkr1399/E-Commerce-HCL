import React, { useEffect, useState } from 'react'
import { Product } from '../types'
import { ProductAPI } from '../services/api'
import ProductCard from '../components/ProductCard'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  useEffect(() => { ProductAPI.list().then(setProducts) }, [])
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
