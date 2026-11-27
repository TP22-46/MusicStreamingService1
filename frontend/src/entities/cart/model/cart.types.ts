export interface CartItem {
  id: number
  pizzaId?: number        
  pizzaVariantId?: number 
  sizeCm?: number         
  pizzaName: string
  price: number 
  imageUrl: string 
  quantity: number
}

export interface Cart {
  items: CartItem[]
  totalPrice: number
}