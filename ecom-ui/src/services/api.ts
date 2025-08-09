import { Product, User, CartItem } from '../types'
import { v4 as uuid } from 'uuid'

const STORAGE_KEYS = {
  PRODUCTS: 'ecom_products_v1',
  USERS: 'ecom_users_v1',
  CARTS: 'ecom_carts_v1'
}

function seededProducts() {
  const p: Product[] = [
   
    { id: 'p2', name: 'Java', description: 'Java course with complete practical knowledge', price: 99.0, stock: 10 },
    { id: 'p3', name: 'React', description: 'React course with hands-on projects', price: 12.0, stock: 50 },
    { id: 'p4', name: 'Mongodb', description: 'Mongodb complete course', price: 59.99, stock: 20 },
    { id: 'p5', name: 'Javascript', description: 'Javascript course with complete practical knowledge', price: 99.0, stock: 10 },
    { id: 'p6', name: 'Angular', description: 'Angular course with hands-on projects', price: 12.0, stock: 50 },
     { id: 'p1', name: 'C++', description: 'C++ complete course', price: 59.99, stock: 20 },

  ]
  return p
}

function getStore<T>(k: string, fallback: T) {
  const raw = localStorage.getItem(k)
  if (!raw) {
    localStorage.setItem(k, JSON.stringify(fallback))
    return fallback
  }
  return JSON.parse(raw) as T
}

export const ProductAPI = {
  list: async (): Promise<Product[]> => {
    return getStore<Product[]>(STORAGE_KEYS.PRODUCTS, seededProducts())
  },
  get: async (id: string) => {
    const items = getStore<Product[]>(STORAGE_KEYS.PRODUCTS, seededProducts())
    return items.find((p) => p.id === id) || null
  },
  create: async (payload: Omit<Product, 'id'>) => {
    const items = getStore<Product[]>(STORAGE_KEYS.PRODUCTS, seededProducts())
    const newP: Product = { id: uuid(), ...payload }
    items.push(newP)
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(items))
    return newP
  },
  update: async (id: string, data: Partial<Product>) => {
    const items = getStore<Product[]>(STORAGE_KEYS.PRODUCTS, seededProducts())
    const idx = items.findIndex((p) => p.id === id)
    if (idx === -1) return null
    items[idx] = { ...items[idx], ...data }
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(items))
    return items[idx]
  }
}

export const AuthAPI = {
  signup: async (name: string, email: string, role: 'ADMIN' | 'CUSTOMER') => {
    const users = getStore<User[]>(STORAGE_KEYS.USERS, [])
    const exists = users.find((u) => u.email === email)
    if (exists) throw new Error('User already exists')
    const newU: User = { id: uuid(), name, email, role }
    users.push(newU)
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users))
    return { ...newU, token: 'fake-jwt-' + newU.id }
  },
  login: async (email: string) => {
    const users = getStore<User[]>(STORAGE_KEYS.USERS, [])
    const user = users.find((u) => u.email === email)
    if (!user) throw new Error('User not found')
    return { ...user, token: 'fake-jwt-' + user.id }
  }
}

export const CartAPI = {
  getCart: async (userId: string): Promise<CartItem[]> => {
    const carts = getStore<Record<string, CartItem[]>>(STORAGE_KEYS.CARTS, {})
    return carts[userId] || []
  },
  addItem: async (userId: string, item: CartItem) => {
    const carts = getStore<Record<string, CartItem[]>>(STORAGE_KEYS.CARTS, {})
    const userCart = carts[userId] || []
    const idx = userCart.findIndex((c) => c.product.id === item.product.id)
    if (idx >= 0) userCart[idx].quantity += item.quantity
    else userCart.push(item)
    carts[userId] = userCart
    localStorage.setItem(STORAGE_KEYS.CARTS, JSON.stringify(carts))
    return userCart
  },
  removeItem: async (userId: string, productId: string) => {
    const carts = getStore<Record<string, CartItem[]>>(STORAGE_KEYS.CARTS, {})
    const userCart = carts[userId] || []
    carts[userId] = userCart.filter((c) => c.product.id !== productId)
    localStorage.setItem(STORAGE_KEYS.CARTS, JSON.stringify(carts))
    return carts[userId]
  }
}
