import { PizzaCard } from '@/entities/pizza'
import type { Pizza } from '@/entities/pizza'
import { AddToCartButton } from '@/features/add-to-cart'
import './pizza-list.css'

interface PizzaListProps {
  pizzas: Pizza[]
}

// Сетка карточек. Кнопку карточке передаём через слот actions:
// виджет «собирает» карточку (entities) и действие (features) вместе —
// так entities не импортирует features (в FSD импорты только вниз).
export function PizzaList({ pizzas }: PizzaListProps) {
  if (pizzas.length === 0) {
    return <p className="pizza-list__empty">Пицц пока нет 🍕</p>
  }

  return (
    <div className="pizza-list">
      {pizzas.map((pizza) => (
        <PizzaCard
          key={pizza.id}
          pizza={pizza}
          actions={(variant) => (
            // Кнопка сама решит, что отправить на бэкенд:
            // pizzaId или pizzaVariantId (см. add-to-cart-button.tsx)
            <AddToCartButton
              pizzaVariantId={variant.id}
              disabled={!pizza.isAvailable} // нет в наличии — в корзину не добавить
            />
          )}
        />
      ))}
    </div>
  )
}
