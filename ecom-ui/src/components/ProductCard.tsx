import React from 'react'
import { Product } from '../types'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="h-40 bg-gray-100 rounded flex items-center justify-center">{product.image ? <img src={product.image} alt={product.name} /> : <span>Image</span>}</div>
      <h3 className="mt-2 font-semibold">{product.name}</h3>
      <p className="text-sm text-gray-600">{product.description}</p>
      <div className="mt-2 flex items-center justify-between">
        <div className="font-bold">${product.price.toFixed(2)}</div>
        <Link to={`/product/${product.id}`} className="text-blue-600">View</Link>
      </div>
    </div>
  )
}
