import { useGetMyOrdersQuery } from "@/entities/order"
import { OrderCard } from "@/entities/order"
import { getErrorMessage } from '@/shared/lib'

import { Button, Spinner } from "@/shared/ui"

import './my-order-page.css'

export function MyOrdersPage() {
    const { data: orders, isLoading, isError, error, refetch } = useGetMyOrdersQuery()

    const sortedOrders = orders ? [...orders].sort((a, b) => b.id - a.id) : []

    return (
        <div className="my-orders-page">
            <h1 className="my-orders-page__title">Мои заказы</h1>
            {isLoading ? (
                <Spinner />
            ) : isError ? (
                <div className="my-orders-page__error">
                    <p>{getErrorMessage(error)}</p>
                    <Button variant="ghost" onClick={() => refetch()}>
                        Повторить
                    </Button>
                </div>
            ) : sortedOrders.length === 0 ? (
                <p className="my-orders-page__empty">
                    У вас пока нет заказов — самое время выбрать пиццу 🍕
                </p>
            ) : (
                <div className="my-orders-page__list">
                    {sortedOrders.map((order) => (
                        <OrderCard key={order.id} order={order} />
                    ))}
                </div>
            )}
        </div>
    )
}