import { Link } from 'react-router-dom'
import type { Order } from '@/entities/order'
import { formatPrice } from '@/shared/lib'
import { Button } from '@/shared/ui'
import { Modal } from '@/shared/ui'
import './order-success-modal.css'

interface OrderSuccessModalProps {
    order: Order
    onClose: () => void
}

export function OrderSuccessModal({ order, onClose }: OrderSuccessModalProps) {
    return (
    <Modal title="✅ Заказ оформлен!" onClose={onClose}>
      <p className="order-success__number">Заказ №{order.id}</p>

      {/* У позиций заказа нет id, поэтому key — индекс: список статичный,
          порядок после показа уже не меняется */}
      <ul className="order-success__items">
        {order.items.map((item, index) => (
          <li key={index} className="order-success__item">
            <span>
              {item.pizzaName}{item.sizeCm ? `, ${item.sizeCm} см` : ''} × {item.quantity}
            </span>
            <span className="order-success__price">
              {formatPrice(item.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <p className="order-success__total">Сумма: {formatPrice(order.totalPrice)}</p>

      <div className="order-success__actions">
        <Button onClick={onClose}>Отлично!</Button>
        {/* Ссылка на трекинг заказа. onClose закрывает модалку,
            а роутер сам перейдёт на /track */}
        <Link to="/track" className="order-success__track-link" onClick={onClose}>
          Отследить заказ →
        </Link>
      </div>
    </Modal>
  )
}