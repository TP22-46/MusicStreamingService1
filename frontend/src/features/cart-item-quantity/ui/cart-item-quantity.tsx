import { useRemoveFromCartMutation, useSetCartItemQuantityMutation } from "@/entities/cart"
import type { CartItem } from "@/entities/cart"

import { getErrorMessage } from "@/shared/lib"

import './cart-item-quantity.css'

interface CartItemQuantityProps {
    item: CartItem
}


export function CartItemQuantity({ item }: CartItemQuantityProps) {
    const [setQuantity, { isLoading: setting }] = useSetCartItemQuantityMutation()
    const [removeFromCart, { isLoading: removing, error }] = useRemoveFromCartMutation()
    const busy = setting || removing

    const changeQuantity = (nextQuantity: number) => {
        if (nextQuantity < 1) {
            removeFromCart(item.id)
        } else {
            setQuantity({ id: item.id, quantity: nextQuantity })
        }
    }
    return (
        <div className="cart-item-quantity">
            <button
                type="button"
                className="cart-item-quantity__button"
                aria-label={item.quantity === 1 ? 'Убрать из корзины' : 'Уменьшить количество'}
                disabled={busy}
                onClick={() => changeQuantity(item.quantity - 1)}
            >
                -
            </button>
            <span className="cart-item-quantity__value">{item.quantity}</span>
            <button
                type="button"
                className="cart-item-quantity__button"
                aria-label="Увеличить количество"
                disabled={busy || item.quantity >= 99} // бэкенд разрешает максимум 99
                onClick={() => changeQuantity(item.quantity + 1)}
            >
                +
            </button>
            {error && <span className="cart-item-quantity__error">{getErrorMessage(error)}</span>}
        </div>
    )
}