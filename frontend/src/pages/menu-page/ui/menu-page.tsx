import { useState } from 'react'
import { useGetCategoriesQuery } from '@/entities/category'

import { useGetPizzasQuery } from '@/entities/pizza'
import { getErrorMessage } from '@/shared/lib'

import { PizzaList } from '@/widgets/pizza-list'

import { Button } from '@/shared/ui'
import { Spinner } from '@/shared/ui'

import { CartPanel } from '@/widgets/cart-panel'
import { CategoryChips } from './category-chips' 

import './menu-page.css'

export function MenuPage() {
    const [categoryId, setCategoryId] = useState<number | undefined>(undefined)

    const { data: categories } = useGetCategoriesQuery()
    const {
        data: pizzas,
        isLoading,
        isError,
        error,
        refetch,
    } = useGetPizzasQuery(categoryId)

    return (
        <div className="menu-page">
      {/* Десктоп: каталог слева, корзина справа (sticky).
          Мобильный: одна колонка, корзина под каталогом. */}
      <div className="menu-page__layout">
        <section className="menu-page__catalog">
          {/* Чипы показываем, когда категории загрузились;
              без них меню тоже работает (чип «Все» всегда на месте) */}
          <CategoryChips
            categories={categories ?? []}
            selectedId={categoryId}
            onSelect={setCategoryId}
          />

          {isLoading ? (
            <Spinner />
          ) : isError ? (
            // Ошибка сети: сообщение + кнопка «Повторить»
            <div className="menu-page__error">
              <p>{getErrorMessage(error)}</p>
              <Button variant="ghost" onClick={() => refetch()}>
                Повторить
              </Button>
            </div>
          ) : (
            <PizzaList pizzas={pizzas ?? []} />
          )}
        </section>

        <div className="menu-page__cart">
          {/* Корзина загружает и обновляет себя сама через RTK Query */}
          <CartPanel />
        </div>
      </div>
    </div>
    )
}