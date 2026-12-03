import { useAddToCartMutation } from "@/entities/cart"

import { getErrorMessage } from "@/shared/lib"
import { Button } from "@/shared/ui"

import './add-to-cart-button.css'


interface AddToCartButtonProps {
    pizzaVariantId: number
    disabled?: boolean
}

export function AddToCartButton({ pizzaVariantId, disabled }: AddToCartButtonProps) {
    const [addToCart, { isLoading, error }] = useAddToCartMutation()

    return (
        <>
            <Button onClick={() => addToCart({ pizzaVariantId })} disabled={disabled || isLoading}>
                {isLoading ? 'Добавляем...' : 'В корзину'}
            </Button>
            {error && <p className="add-to-cart__error">{getErrorMessage(error)}</p>}
        </>
    )
}