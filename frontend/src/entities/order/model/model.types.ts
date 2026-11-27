export type OrderStatus = 'New' | 'Cooking' | 'Delivering' | 'Done'

export const ORDER_STATUS_STEPS: { status: OrderStatus; label: string }[] = [
  { status: 'New', label: 'Принят' },
  { status: 'Cooking', label: 'Готовится' },
  { status: 'Delivering', label: 'Курьер в пути' },
  { status: 'Done', label: 'Доставлен' },
]

export type DeliveryType = 'Delivery' | 'Pickup'

export type PaymentMethod = 'Online' | 'Card' | 'Cash'

export interface OrderItem {
  pizzaName: string
  sizeCm?: number
  price: number
  quantity: number
}

export interface Order {
  id: number
  createdAt: string
  status: OrderStatus
  name: string
  phone: string
  deliveryType: DeliveryType
  address: string | null
  paymentMethod: PaymentMethod
  comment: string | null
  totalPrice: number
  items: OrderItem[]
}

export interface CheckoutDto {
  name: string
  phone: string
  deliveryType: DeliveryType
  address?: string
  paymentMethod: PaymentMethod
  comment?: string
}