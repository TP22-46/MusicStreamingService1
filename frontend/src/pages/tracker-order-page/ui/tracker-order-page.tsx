import { useEffect, useState, type FormEvent } from 'react'
import { useLazyGetOrderByIdQuery } from '@/entities/order'
import { OrderCard } from '@/entities/order'
import { getErrorMessage } from '@/shared/lib'
import { useAppSelector } from '@/shared/lib'
import { Button } from '@/shared/ui'
import './tracker-order-page.css'

export function TrackOrderPage() {
    const lastOrderNumber = useAppSelector((state) => state.order.lastOrderNumber)

    const [inputValue, setInputValue] = useState(
        lastOrderNumber !== null ? String(lastOrderNumber) : '',
    )

    const [trigger, { data: order, isFetching, isError, error }] =
        useLazyGetOrderByIdQuery()

    const search = (orderNumber: number) => {
        trigger(orderNumber)
    }

    useEffect(() => {
        if (lastOrderNumber !== null) {
            trigger(lastOrderNumber)
        }
    }, [])

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault()
        const orderNumber = Number(inputValue)

        if (Number.isInteger(orderNumber) && orderNumber > 0) {
            search(orderNumber)
        }
    }

    return (
        <div className="track-order-page">
            <h1 className="track-order-page__title">Отследить заказ</h1>

            <form className="track-order-page__form" onSubmit={handleSubmit}>
                <input
                    className="track-order-page__input"
                    type="number"
                    min={1}
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    placeholder="Номер заказа"
                    required
                />
                <Button type="submit" disabled={isFetching}>
                    {isFetching ? 'Ищем…' : 'Найти'}
                </Button>
            </form>

            {isError && (
                // 404 = заказа с таким номером нет; остальные ошибки — общий текст
                <p className="track-order-page__error">
                    {'status' in error && error.status === 404
                        ? `Заказ №${inputValue} не найден. Проверьте номер — он указан при оформлении заказа.`
                        : getErrorMessage(error)}
                </p>
            )}

            {order && <OrderCard order={order} />}
        </div>
    )
}