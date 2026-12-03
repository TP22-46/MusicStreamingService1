import { formatDate, formatPrice } from "@/shared/lib"
import { ORDER_STATUS_STEPS, type Order } from "@/entities/order"

import './order-card.css'

interface Props {
    order: Order
}

export function OrderCard({ order }: Props) {
    const currentStep = ORDER_STATUS_STEPS.findIndex((step) => step.status === order.status)

    return (
        <article className="order-card">
            <div className="order-card__header">
                <span className="order-card__number">Заказ №{order.id}</span>
                <time className="order-card__date">{formatDate(order.createdAt)}</time>
            </div>

            <ol className="order-card__steps">
                {ORDER_STATUS_STEPS.map((step, index) => (
                    <li
                        key={step.status}
                        className={`order-card__step ${index <= currentStep ? 'order-card__step--active' : ''}`}
                    >
                        {step.label}
                    </li>
                ))}
            </ol>

            <ul className="order-card__items">
                {order.items.map((item, index) => (
                    <li key={index} className="order-card__item">
                        <span>
                            {item.pizzaName}
                            {/* Размер появляется, когда на бэкенде сделан день 6 */}
                            {item.sizeCm ? `, ${item.sizeCm} см` : ''} × {item.quantity}
                        </span>
                        <span className="order-card__item-price">
                            {formatPrice(item.price * item.quantity)}
                        </span>
                    </li>
                ))}
            </ul>
            <p className="order-card__delivery">
                {order.deliveryType === 'Delivery'
                    ? `🛵 Доставка: ${order.address}`
                    : '🏃 Самовывоз'}
            </p>
            {order.comment && <p className="order-card__comment">💬 {order.comment}</p>}
            <p className="order-card__total">Итого: {formatPrice(order.totalPrice)}</p>
        </article>
    )
}