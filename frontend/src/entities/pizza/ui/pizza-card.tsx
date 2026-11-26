import {useState} from 'react'

import { formatPrice } from '@/shared/lib'

import type {Pizza} from '@/entities/pizza'

import './pizza-card.css'

export function PizzaCard({pizza}: {pizza: Pizza}){
    const[failedUrl, setFailedUrl] = useState<string | null>(null)
    const imageUrl = typeof pizza.imageUrl === 'string' ? pizza.imageUrl.trim() :''
    const showPlaceholder = imageUrl === '' || failedUrl === imageUrl
    const price =
        pizza.price ??
        pizza.variants?.find((variant) => variant.sizeCm === 30)?.price ??
        [...(pizza.variants ?? [])].sort((a,b) => a.price - b.price)[0]?.price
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
        // Картинка не загрузилась (битая ссылка, 404) — показываем заглушку,
        // а не стандартную «сломанную» иконку браузера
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
    </div>
  </article>
    )
}