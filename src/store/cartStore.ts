import { create } from 'zustand'

interface Product {
  productId: string
  quantity: number
  price: number
  name: string
}

interface CartStore {
  items: Product[]
  total: number
  addItem: (item: Product) => void
  removeItem: (productId: string) => void
  clearCart: () => void
  getItemCount: () => number
}

export const useCart = create<CartStore>((set, get) => ({
  items: [],
  total: 0,

  addItem: (item: Product) => {
    set((state) => {
      const existingItem = state.items.find((i) => i.productId === item.productId)
      let newItems

      if (existingItem) {
        newItems = state.items.map((i) =>
          i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i
        )
      } else {
        newItems = [...state.items, item]
      }

      const newTotal = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
      return { items: newItems, total: newTotal }
    })
  },

  removeItem: (productId: string) => {
    set((state) => {
      const newItems = state.items.filter((i) => i.productId !== productId)
      const newTotal = newItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
      return { items: newItems, total: newTotal }
    })
  },

  clearCart: () => set({ items: [], total: 0 }),

  getItemCount: () => {
    const state = get()
    return state.items.reduce((sum, item) => sum + item.quantity, 0)
  },
}))
