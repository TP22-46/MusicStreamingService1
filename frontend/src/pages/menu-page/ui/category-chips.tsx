import type { Category } from "@/entities/category"

import './category-chips.css'

interface CategoryChipsProps {
    categories: Category[]
    selectedId?: number // undefined = выбран чип «Все»
    onSelect: (categoryId?: number) => void
}

export function CategoryChips({ categories, selectedId, onSelect }: CategoryChipsProps) {
    return (
        <div className="category-chips" role="group" aria-label="Фильтр по категориям">
            <button
                type="button"
                className={`category-chips__chip ${selectedId === undefined ? 'category-chips__chip--active' : ''}`}
                aria-pressed={selectedId === undefined}
                onClick={() => onSelect(undefined)}
            >
                Все
            </button>
            {categories.map((category) => (
                <button
                    key={category.id}
                    type="button"
                    className={`category-chips__chip ${selectedId === category.id ? 'category-chips__chip--active' : ''}`}
                    aria-pressed={selectedId === category.id}
                    onClick={() => onSelect(category.id)}
                >
                    {category.name}
                </button>
            ))}
        </div>
    )
}