export interface PizzaVariant {
  id: number
  sizeCm: number
  price: number
}

export interface Pizza {
  id: number
  name: string
  description: string
  imageUrl: string // может быть пустой строкой — тогда показываем заглушку 🍕
  isAvailable: boolean
  categoryId: number
  categoryName: string
  variants: PizzaVariant[]
}