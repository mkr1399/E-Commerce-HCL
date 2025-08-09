export type Role = 'ADMIN' | 'CUSTOMER'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  token?: string
}

export interface Product {
  id: string
  name: string
  description?: string
  price: number
  stock?: number
  image?: string
}

export interface CartItem {
  product: Product
  quantity: number
}
