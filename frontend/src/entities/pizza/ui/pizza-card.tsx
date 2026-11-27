import { useState, type ReactNode } from 'react'

import { formatPrice } from '@/shared/lib'

import type { Pizza } from '@/entities/pizza'

import './pizza-card.css'

interface PizzaCardProps {
    pizza: Pizza
    actions?: ReactNode
}

export function PizzaCard({ pizza, actions }: PizzaCardProps) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null)

    const imageUrl = typeof pizza.imageUrl === 'string' ? pizza.imageUrl.trim() : ''

    const showPlaceholder = imageUrl === '' || failedUrl === imageUrl

    const price =
        pizza.price ??
        pizza.variants?.find((variant) => variant.sizeCm === 30)?.price ??
        [...(pizza.variants ?? [])].sort((a, b) => a.price - b.price)[0]?.price

    return (
        <article className="pizza-card">
            {showPlaceholder ? (
                <div className="pizza-card__placeholder" aria-hidden="true">
                    🍕
                </div>
            ) : (
                <img
                    className="pizza-card__image"
                    src={imageUrl}
                    alt={pizza.name}
                    onError={() => setFailedUrl(imageUrl)}
                />
            )}
            <div className="pizza-card__body">
                <div className="pizza-card__row">
                    <h3 className="pizza-card__name">{pizza.name}</h3>
                    <span className="pizza-card__price">{formatPrice(price)}</span>
                </div>
                <p className="pizza-card__description">{pizza.description}</p>

                {!pizza.isAvailable && (
                    <p className="pizza-card__unavailable">Нет в наличии</p>
                )}
                {/* Кнопки-действия приходят снаружи через слот */}
                {actions && <div className="pizza-card__actions">{actions}</div>}
            </div>
        </article>
    )
}