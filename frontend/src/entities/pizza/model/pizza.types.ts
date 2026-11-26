export interface PizzaVariant {
  id: number
  sizeCm: number
  price: number
}

export interface Pizza {
  id: number
  name: string
  description: string
  imageUrl: string
  isAvailable: boolean
  price?: number            
  variants?: PizzaVariant[] 
}