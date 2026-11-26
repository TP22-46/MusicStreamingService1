import { useGetPizzasQuery } from '@/entities/pizza'
import { getErrorMessage } from '@/shared/lib'

import { PizzaList } from '@/widgets/pizza-list'

import { Button } from '@/shared/ui'
import { Spinner } from '@/shared/ui'

import './menu-page.css'

export function MenuPage() {
    const { data: pizzas, isLoading, isError, error, refetch } = useGetPizzasQuery()

    return (
        <div className="menu-page">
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
        </div>
    )
}