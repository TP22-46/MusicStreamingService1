import { useState } from "react"

import { useGetCartQuery, useRemoveFromCartMutation } from "@/entities/cart"
import type { CartItem } from "@/entities/cart"

import type { Order } from '@/entities/order'
import { setLastOrderNumber } from "@/entities/order"
import { CheckoutModal, OrderSuccessModal } from "@/features/checkout"
import { useAppDispatch } from "@/shared/lib"

import { CartItemQuantity } from "@/features/cart-item-quantity"

import { formatPrice, getErrorMessage } from "@/shared/lib"
import { Button } from "@/shared/ui"

import './cart-panel.css'


function CartItemThumb({ item }: { item: CartItem }) {
    const [failed, setFailed] = useState(false)

    if (!item.imageUrl || failed) {
        return (
            <span className="cart-panel__thumb cart-panel__thumb--placeholder" aria-hidden="true">
                🍕
            </span>
        )
    }
    return (
        <img
            className="cart-panel__thumb"
            src={item.imageUrl}
            alt={item.pizzaName}
            onError={() => setFailed(true)}
        />
    )
}

export function CartPanel() {
    const dispatch = useAppDispatch()
    const { data: cart, isLoading, isError, error, refetch } = useGetCartQuery()
    const [removeFromCart] = useRemoveFromCartMutation()

    const [checkoutOpen, setCheckoutOpen] = useState(false)
    const [ordered, setOrdered] = useState<Order | null>(null)

    const [removingId, setRemovingId] = useState<number | null>(null)

    const count = cart ? cart.items.reduce((sum, item) => sum + item.quantity, 0) : 0

    const handleOrdered = (order: Order) => {
        setCheckoutOpen(false)
        setOrdered(order)
        dispatch(setLastOrderNumber(order.id))
    }

    const handleRemove = async (id: number) => {
        setRemovingId(id)
        await removeFromCart(id)
        setRemovingId(null)
    }

    return (
        <aside className="cart-panel">
            <h2 className="cart-panel__title">🛒 Корзина ({count})</h2>

            {checkoutOpen && (
                <CheckoutModal onOrdered={handleOrdered} onClose={() => setCheckoutOpen(false)} />
            )}

            {ordered && (
                <OrderSuccessModal order={ordered} onClose={() => setOrdered(null)} />
            )}
            {isLoading ? (
                <p className="cart-panel__empty">Загружаем корзину…</p>
            ) : isError ? (
                // Корзину загрузить не удалось (чаще всего бэкенд выключен).
                // refetch — функция повторной загрузки, её даёт хук запроса.
                <div className="cart-panel__error-block">
                    <p className="cart-panel__error">{getErrorMessage(error)}</p>
                    <Button variant="ghost" onClick={() => refetch()}>
                        Повторить
                    </Button>
                </div>
            ) : !cart || cart.items.length === 0 ? (
                <p className="cart-panel__empty">Корзина пуста — добавьте пиццу 🍕</p>
            ) : (
                <>
                    <ul className="cart-panel__items">
                        {cart.items.map((item) => (
                            <li key={item.id} className="cart-panel__item">
                                {/* Мини-картинка или 🍕, если ссылки нет / она битая */}
                                <CartItemThumb item={item} />
                                <div className="cart-panel__info">
                                    <p className="cart-panel__name">
                                        {item.pizzaName}
                                        {/* Размер появляется, когда на бэкенде сделан день 6 */}
                                        {item.sizeCm ? `, ${item.sizeCm} см` : ''}
                                    </p>
                                    <p className="cart-panel__price">
                                        {formatPrice(item.price)} × {item.quantity}
                                    </p>
                                    <CartItemQuantity item={item} />
                                </div>
                                <button
                                    type="button"
                                    className="cart-panel__remove"
                                    aria-label={`Убрать «${item.pizzaName}» из корзины`}
                                    disabled={removingId === item.id}
                                    onClick={() => handleRemove(item.id)}
                                >
                                    ×
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="cart-panel__total">
                        <span>Итого:</span>
                        <span className="cart-panel__total-price">{formatPrice(cart.totalPrice)}</span>
                    </div>

                    <Button className="cart-panel__checkout" onClick={() => setCheckoutOpen(true)}>
                        Заказать
                    </Button>

                </>
            )}
        </aside>
    )

}

