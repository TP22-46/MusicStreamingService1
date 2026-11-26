import { PizzaCard } from "@/entities/pizza"
import type { Pizza } from "@/entities/pizza"

import './pizza-list.css'

interface PizzaListProps {
    pizzas: Pizza[]
}

export function PizzaList({ pizzas }: PizzaListProps) {
    if (pizzas.length === 0) {
        return <p className="pizza-list__empty">Пицц пока нет 🍕</p>
    }

    return (
        <div className="pizza-list">
            {pizzas.map((pizza) => (
                <PizzaCard key={pizza.id} pizza={pizza} />
            ))}
        </div>
    )
}