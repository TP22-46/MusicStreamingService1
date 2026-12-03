import { useState, type ReactNode } from 'react'

import { formatPrice } from '@/shared/lib'

import type { Pizza, PizzaVariant } from '@/entities/pizza'

import './pizza-card.css'

interface PizzaCardProps {
    pizza: Pizza
    actions?: (selectedVariant: PizzaVariant) => ReactNode
}

export function PizzaCard({ pizza, actions }: PizzaCardProps) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null)

    const imageUrl = typeof pizza.imageUrl === 'string' ? pizza.imageUrl.trim() : ''

    const showPlaceholder = imageUrl === '' || failedUrl === imageUrl

    const variants = [...pizza.variants].sort((a, b) => a.sizeCm - b.sizeCm)

    const [selectedVariantId, setSelectedVariantId] = useState<number | null>(
        variants.find((variant) => variant.sizeCm === 30)?.id ?? variants[0]?.id ?? null
    )
    const selectedVariant = variants.find((variant) => variant.id === selectedVariantId) ?? variants[0]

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
                    <span className="pizza-card__price">{selectedVariant ? formatPrice(selectedVariant.price) : '—'}</span>
                </div>
                <p className="pizza-card__description">{pizza.description}</p>

                {variants.length > 0 && (
                    <div className="pizza-card__sizes" role="group" aria-label="Размер пиццы">
                        {variants.map((variant) => (
                            <button
                                key={variant.id}
                                type="button"
                                className={`pizza-card__size ${variant.id === selectedVariant?.id ? 'pizza-card__size--active' : ''
                                    }`}
                                aria-pressed={variant.id === selectedVariant?.id}
                                onClick={() => setSelectedVariantId(variant.id)}
                            >
                                {variant.sizeCm} см
                            </button>
                        ))}
                    </div>
                )}

                {!pizza.isAvailable && (
                    <p className="pizza-card__unavailable">Нет в наличии</p>
                )}
                {/* Кнопки-действия приходят снаружи через слот */}
                {actions && selectedVariant && <div className="pizza-card__actions">{actions(selectedVariant)}</div>}
            </div>
        </article>
    )
}